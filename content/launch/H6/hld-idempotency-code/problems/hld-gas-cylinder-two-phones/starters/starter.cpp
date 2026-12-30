#include <bits/stdc++.h>
using namespace std;

// What begin returns: {"done", answer}, {"wait", 0} or {"run", n}.
struct Reply {
    string word;
    variant<int, string> value;
};

template <class V>
class Store {
    map<string, optional<V>> values;

public:
    function<void()> meanwhile;

    optional<V> get(const string& key) { return values[key]; }

    bool swap(const string& key, const optional<V>& old, const optional<V>& next) {
        otherServer();
        if (values[key] != old) return false;
        values[key] = next;
        return true;
    }

    void otherServer() {
        auto act = exchange(meanwhile, nullptr);
        if (act) act();
    }
};

class Desk {
public:
    // What a key holds in the store. Give the tuple the types you need.
    using Value = tuple<int>;

private:
    Store<Value>& store;
    int lease;

public:
    Desk(Store<Value>& store, int lease) : store(store), lease(lease) {}

    Reply begin(int now, const string& key) {
        // TODO: done, wait or run?
        return {"wait", 0};
    }

    bool finish(const string& key, int n, const optional<string>& answer) {
        return false;
    }
};

// ---- The program around your class. ----
int main() {
    int q, servers, lease;
    cin >> q >> servers >> lease;
    Store<Desk::Value> store;
    vector<Desk> desks;
    for (int i = 0; i <= servers; i++) desks.emplace_back(store, lease);
    map<pair<string, int>, Desk*> owner;  // of each run that has not finished

    auto begin = [&](int now, const string& key, int server) {
        Reply r = desks[server].begin(now, key);
        string line = to_string(server) + " " + r.word;
        if (r.word == "run") {
            int n = get<int>(r.value);
            owner[{key, n}] = &desks[server];
            line += " " + to_string(n);
        } else if (r.word == "done") {
            line += " " + get<string>(r.value);
        }
        return line + "\n";
    };

    for (int i = 1; i < q; i++) {
        string kind, key, answer, first, second;
        int now, server, n;
        cin >> kind >> now >> key;
        if (kind == "begin" || kind == "race") cin >> server;
        else cin >> n >> answer;
        if (kind == "race" || kind == "late") {
            int other;
            cin >> other;
            store.meanwhile = [&, other] { second = begin(now, key, other); };
        }
        if (kind == "begin" || kind == "race") {
            first = begin(now, key, server);
        } else {
            auto run = owner.find({key, n});
            if (run == owner.end()) {
                store.meanwhile = nullptr;
                continue;
            }
            Desk& desk = *run->second;
            owner.erase(run);
            first = desk.finish(key, n, answer == "fail" ? nullopt : optional<string>(answer)) ? "kept\n" : "too late\n";
        }
        store.otherServer();
        cout << first << second;
    }
}
