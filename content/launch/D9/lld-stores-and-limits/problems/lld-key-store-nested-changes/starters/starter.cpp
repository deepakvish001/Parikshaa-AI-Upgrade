#include <bits/stdc++.h>
using namespace std;

struct Clock {
    virtual ~Clock() = default;
    virtual long long now() const = 0;
};

class Store {
public:
    explicit Store(shared_ptr<Clock> clock) {} // TODO
    void set(const string& key, const string& value) {}
    void setFor(const string& key, const string& value, long long seconds) {}
    string get(const string& key) const { return ""; }
    bool remove(const string& key) { return false; }
    vector<string> keys() const { return {}; }
    void begin() {}
    bool commit() { return false; }
    bool rollback() { return false; }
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
