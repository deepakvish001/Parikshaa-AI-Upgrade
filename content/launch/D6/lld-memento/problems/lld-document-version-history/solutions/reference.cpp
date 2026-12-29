#include <bits/stdc++.h>
using namespace std;

struct Change {
    string section, text;  // text "" = erased
};

struct Vault {
    virtual ~Vault() = default;
    virtual void put(int version, const vector<Change>& changes) = 0;
    virtual vector<Change> get(int version) const = 0;
    virtual void remove(int version) = 0;
    virtual vector<int> versions() const = 0;
};

class History {
    using Doc = map<string, string>;
    shared_ptr<Vault> vault;
    Doc doc;

    int newest() const {
        auto versions = vault->versions();
        return versions.empty() ? 0 : versions.back();
    }
    Doc at(int version) const {
        Doc result;
        for (int v : vault->versions()) {
            if (v > version) break;
            for (const auto& c : vault->get(v)) {
                if (c.text.empty()) result.erase(c.section);
                else result[c.section] = c.text;
            }
        }
        return result;
    }
    static vector<Change> difference(const Doc& before, const Doc& after) {
        Doc changed;
        for (const auto& s : before)
            if (!after.count(s.first)) changed[s.first] = "";
        for (const auto& s : after) {
            auto old = before.find(s.first);
            if (old == before.end() || old->second != s.second) changed[s.first] = s.second;
        }
        vector<Change> result;
        for (const auto& s : changed) result.push_back({s.first, s.second});
        return result;
    }
    static vector<string> texts(const Doc& doc) {
        vector<string> result;
        for (const auto& s : doc) result.push_back(s.first + ":" + s.second);
        return result;
    }

public:
    explicit History(shared_ptr<Vault> v) : vault(move(v)) { doc = at(newest()); }
    void write(const string& section, const string& text) { doc[section] = text; }
    bool erase(const string& section) { return doc.erase(section) > 0; }
    vector<string> now() const { return texts(doc); }
    int commit() {
        int last = newest();
        auto changes = difference(at(last), doc);
        if (changes.empty()) return 0;
        vault->put(last + 1, changes);
        return last + 1;
    }
    vector<string> rebuild(int version) const { return texts(at(version)); }
    bool goTo(int version) {
        auto versions = vault->versions();
        if (std::find(versions.begin(), versions.end(), version) == versions.end()) return false;
        doc = at(version);
        return true;
    }
    bool drop(int version) {
        auto versions = vault->versions();
        auto it = std::find(versions.begin(), versions.end(), version);
        if (it == versions.end() || it + 1 == versions.end()) return false;
        int following = *(it + 1);
        auto changes = difference(at(version - 1), at(following));
        vault->remove(version);
        vault->put(following, changes);
        return true;
    }
};

// ---- The program around your classes. ----
struct Drawer : Vault {
    map<int, vector<Change>> lists;
    void put(int version, const vector<Change>& changes) override { lists[version] = changes; }
    vector<Change> get(int version) const override { return lists.at(version); }
    void remove(int version) override { lists.erase(version); }
    vector<int> versions() const override {
        vector<int> result;
        for (const auto& l : lists) result.push_back(l.first);
        return result;
    }
};

string yes(bool b) { return b ? "yes" : "no"; }

string joined(const vector<string>& words) {
    string text;
    for (const auto& w : words) text += (text.empty() ? "" : " ") + w;
    return text.empty() ? "-" : text;
}

int main() {
    int q, v;
    cin >> q;
    auto vault = make_shared<Drawer>();
    auto h = make_unique<History>(vault);
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "write") { cin >> a >> b; h->write(a, b); }
        else if (name == "erase") { cin >> a; cout << yes(h->erase(a)) << "\n"; }
        else if (name == "now") cout << joined(h->now()) << "\n";
        else if (name == "commit") cout << h->commit() << "\n";
        else if (name == "goto") { cin >> v; cout << yes(h->goTo(v)) << "\n"; }
        else if (name == "drop") { cin >> v; cout << yes(h->drop(v)) << "\n"; }
        else if (name == "size") {
            size_t size = 0;
            for (const auto& l : vault->lists) size += l.second.size();
            cout << size << "\n";
        }
        else if (name == "reopen") h = make_unique<History>(vault);
        else {
            cin >> v;
            if (!vault->lists.count(v)) cout << "unknown\n";
            else if (name == "rebuild") cout << joined(h->rebuild(v)) << "\n";
            else {
                vector<string> words;
                for (const auto& c : vault->lists[v]) words.push_back(c.section + (c.text.empty() ? "!" : ":" + c.text));
                cout << joined(words) << "\n";
            }
        }
    }
}
