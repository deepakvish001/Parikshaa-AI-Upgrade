#include <bits/stdc++.h>
using namespace std;

struct EvictionRule {
    virtual ~EvictionRule() = default;
    virtual void added(const string& key) = 0;
    virtual void used(const string& key) = 0;
    virtual void removed(const string& key) = 0;
    virtual string choose() = 0;
};

// Keys in a row: add at the end, take out anywhere, look at the first.
class KeyRow {
    list<string> row;
    unordered_map<string, list<string>::iterator> places;

public:
    void add(const string& key) { places[key] = row.insert(row.end(), key); }
    void take(const string& key) {
        auto place = places.find(key);
        row.erase(place->second);
        places.erase(place);
    }
    const string& first() const { return row.front(); }
    vector<string> all() const { return {row.begin(), row.end()}; }
};

class OldestFirst : public EvictionRule {
    KeyRow row;

public:
    void added(const string& key) override { row.add(key); }
    void used(const string&) override {}
    void removed(const string& key) override { row.take(key); }
    string choose() override { return row.first(); }
};

class LeastRecent : public EvictionRule {
    KeyRow row;

public:
    void added(const string& key) override { row.add(key); }
    void used(const string& key) override {
        row.take(key);
        row.add(key);
    }
    void removed(const string& key) override { row.take(key); }
    string choose() override { return row.first(); }
};

class LeastUsed : public EvictionRule {
    unordered_map<string, pair<int, int>> notes;  // key -> uses, moment of the last use
    int moment = 0;

public:
    void added(const string& key) override { used(key); }
    void used(const string& key) override {
        auto& note = notes[key];
        note = {note.first + 1, ++moment};
    }
    void removed(const string& key) override { notes.erase(key); }
    string choose() override {
        auto before = [](const auto& a, const auto& b) { return a.second < b.second; };
        return min_element(notes.begin(), notes.end(), before)->first;
    }
};

class Cache {
    int capacity;
    shared_ptr<EvictionRule> rule;
    unordered_map<string, string> values;
    KeyRow order;

    bool isThere(const string& key) const { return values.count(key) > 0; }
    void drop(const string& key) {
        values.erase(key);
        order.take(key);
        rule->removed(key);
    }
    string evict() {
        string key = rule->choose();
        drop(key);
        return key;
    }

public:
    Cache(int capacity, shared_ptr<EvictionRule> rule) : capacity(capacity), rule(move(rule)) {}
    string get(const string& key) {
        if (!isThere(key)) return "";
        rule->used(key);
        return values[key];
    }
    string put(const string& key, const string& value) {
        if (isThere(key)) {
            values[key] = value;
            rule->used(key);
            return "";
        }
        string left = static_cast<int>(values.size()) >= capacity ? evict() : "";
        values[key] = value;
        order.add(key);
        rule->added(key);
        return left;
    }
    bool remove(const string& key) {
        if (!isThere(key)) return false;
        drop(key);
        return true;
    }
    vector<string> keys() const { return order.all(); }
    vector<string> resize(int size) {
        capacity = size;
        vector<string> left;
        while (static_cast<int>(values.size()) > capacity) left.push_back(evict());
        return left;
    }
    void setRule(shared_ptr<EvictionRule> next) {
        rule = move(next);
        for (const string& key : order.all()) rule->added(key);
    }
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
