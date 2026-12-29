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
public:
    explicit History(shared_ptr<Vault> vault) {} // TODO
    void write(const string& section, const string& text) {}
    bool erase(const string& section) { return false; }
    vector<string> now() const { return {}; }
    int commit() { return 0; }
    vector<string> rebuild(int version) const { return {}; }
    bool goTo(int version) { return false; }
    bool drop(int version) { return false; }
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
