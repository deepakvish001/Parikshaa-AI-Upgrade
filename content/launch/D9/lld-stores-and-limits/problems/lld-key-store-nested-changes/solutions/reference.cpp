#include <bits/stdc++.h>
using namespace std;

struct Clock {
    virtual ~Clock() = default;
    virtual long long now() const = 0;
};

class Store {
    struct Entry {
        string value;
        long long deadline;
    };
    using Entries = map<string, Entry>;
    using Notes = map<string, optional<Entry>>;

    shared_ptr<Clock> clock;
    Entries entries;
    vector<Notes> open;  // for each open transaction: key -> the entry before it

    bool isThere(const string& key) const {
        auto it = entries.find(key);
        return it != entries.end() && clock->now() < it->second.deadline;
    }
    void put(const string& key, const optional<Entry>& entry) {
        if (entry) entries[key] = *entry;
        else entries.erase(key);
    }
    void change(const string& key, const optional<Entry>& entry) {
        if (!open.empty()) {
            auto it = entries.find(key);
            open.back().emplace(key, it == entries.end() ? nullopt : optional<Entry>(it->second));
        }
        put(key, entry);
    }

public:
    explicit Store(shared_ptr<Clock> clock) : clock(move(clock)) {}
    void set(const string& key, const string& value) { change(key, Entry{value, LLONG_MAX}); }
    void setFor(const string& key, const string& value, long long seconds) {
        change(key, Entry{value, clock->now() + seconds});
    }
    string get(const string& key) const { return isThere(key) ? entries.at(key).value : ""; }
    bool remove(const string& key) {
        bool there = isThere(key);
        if (there) change(key, nullopt);
        return there;
    }
    vector<string> keys() const {
        vector<string> result;
        for (const auto& item : entries)
            if (isThere(item.first)) result.push_back(item.first);
        return result;
    }
    void begin() { open.emplace_back(); }
    bool commit() {
        if (open.empty()) return false;
        Notes notes = move(open.back());
        open.pop_back();
        // insert leaves the older notes of the outer transaction as they are
        if (!open.empty()) open.back().insert(notes.begin(), notes.end());
        return true;
    }
    bool rollback() {
        if (open.empty()) return false;
        for (const auto& note : open.back()) put(note.first, note.second);
        open.pop_back();
        return true;
    }
};

// ---- The program around your classes. ----
struct HandClock : Clock {
    long long time = 0;
    long long now() const override { return time; }
};

int main() {
    int q;
    cin >> q;
    auto clock = make_shared<HandClock>();
    Store a(clock), b(clock);
    while (q--) {
        string who, what, key, value;
        long long seconds;
        cin >> who;
        if (who == "tick") {
            cin >> seconds;
            clock->time += seconds;
            continue;
        }
        Store& store = who == "a" ? a : b;
        cin >> what;
        if (what == "set") { cin >> key >> value; store.set(key, value); }
        else if (what == "setfor") { cin >> key >> seconds >> value; store.setFor(key, value, seconds); }
        else if (what == "get") { cin >> key; value = store.get(key); cout << (value.empty() ? "none" : value) << "\n"; }
        else if (what == "keys") {
            string line;
            for (const string& k : store.keys()) line += (line.empty() ? "" : " ") + k;
            cout << (line.empty() ? "-" : line) << "\n";
        }
        else if (what == "begin") store.begin();
        else if (what == "remove") { cin >> key; cout << (store.remove(key) ? "yes" : "no") << "\n"; }
        else cout << ((what == "commit" ? store.commit() : store.rollback()) ? "yes" : "no") << "\n";
    }
}
