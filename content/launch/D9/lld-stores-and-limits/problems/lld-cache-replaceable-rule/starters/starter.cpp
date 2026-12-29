#include <bits/stdc++.h>
using namespace std;

struct EvictionRule {
    virtual ~EvictionRule() = default;
    virtual void added(const string& key) = 0;
    virtual void used(const string& key) = 0;
    virtual void removed(const string& key) = 0;
    virtual string choose() = 0;
};

class OldestFirst : public EvictionRule {
public:
    void added(const string& key) override {} // TODO
    void used(const string& key) override {}
    void removed(const string& key) override {}
    string choose() override { return ""; }
};

class LeastRecent : public EvictionRule {
public:
    void added(const string& key) override {}
    void used(const string& key) override {}
    void removed(const string& key) override {}
    string choose() override { return ""; }
};

class LeastUsed : public EvictionRule {
public:
    void added(const string& key) override {}
    void used(const string& key) override {}
    void removed(const string& key) override {}
    string choose() override { return ""; }
};

class Cache {
public:
    Cache(int capacity, shared_ptr<EvictionRule> rule) {}
    string get(const string& key) { return ""; }
    string put(const string& key, const string& value) { return ""; }
    bool remove(const string& key) { return false; }
    vector<string> keys() const { return {}; }
    vector<string> resize(int capacity) { return {}; }
    void setRule(shared_ptr<EvictionRule> rule) {}
};

// ---- The program around your classes. ----
vector<string> calls;

class LongestName : public EvictionRule {
    set<string> known;

public:
    void added(const string& key) override { calls.push_back("+" + key); known.insert(key); }
    void used(const string& key) override { calls.push_back("*" + key); }
    void removed(const string& key) override { calls.push_back("-" + key); known.erase(key); }
    string choose() override {
        calls.push_back("?");
        string best;
        for (const string& key : known) if (key.size() > best.size()) best = key;
        return best;
    }
};

shared_ptr<EvictionRule> makeRule(const string& kind) {
    if (kind == "oldest") return make_shared<OldestFirst>();
    if (kind == "recent") return make_shared<LeastRecent>();
    if (kind == "used") return make_shared<LeastUsed>();
    return make_shared<LongestName>();
}

string joined(const vector<string>& words) {
    string row;
    for (const string& word : words) row += (row.empty() ? "" : " ") + word;
    return row;
}

int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<Cache>> caches;
    while (q--) {
        string what, name, x, y, answer;
        int capacity;
        cin >> what;
        if (what != "calls") cin >> name;
        if (what == "cache") {
            cin >> capacity >> x;
            caches[name] = make_unique<Cache>(capacity, makeRule(x));
            continue;
        }
        if (what == "rule") {
            cin >> x;
            caches[name]->setRule(makeRule(x));
            continue;
        }
        if (what == "put") { cin >> x >> y; answer = caches[name]->put(x, y); }
        else if (what == "get") { cin >> x; answer = caches[name]->get(x); if (answer.empty()) answer = "none"; }
        else if (what == "remove") { cin >> x; answer = caches[name]->remove(x) ? "yes" : "no"; }
        else if (what == "keys") answer = joined(caches[name]->keys());
        else if (what == "resize") { cin >> capacity; answer = joined(caches[name]->resize(capacity)); }
        else { answer = joined(calls); calls.clear(); }
        cout << (answer.empty() ? "-" : answer) << "\n";
    }
}
