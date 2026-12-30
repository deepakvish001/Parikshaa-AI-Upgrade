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
    // What a key holds in the store: n, since, answer. Since is -1 when the last run has failed.
    using Value = tuple<int, int, optional<string>>;

private:
    Store<Value>& store;
    int lease;

public:
    Desk(Store<Value>& store, int lease) : store(store), lease(lease) {}

    Reply begin(int now, const string& key) {
        while (true) {
            optional<Value> old = store.get(key);
            auto [n, since, answer] = old.value_or(Value(0, -1, nullopt));
            if (answer) return {"done", *answer};
            if (since >= 0 && now - since < lease) return {"wait", 0};
            if (store.swap(key, old, Value(n + 1, now, nullopt))) return {"run", n + 1};
        }
    }

    bool finish(const string& key, int n, const optional<string>& answer) {
        optional<Value> old = store.get(key);
        return get<0>(*old) == n && store.swap(key, old, Value(n, -1, answer));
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
