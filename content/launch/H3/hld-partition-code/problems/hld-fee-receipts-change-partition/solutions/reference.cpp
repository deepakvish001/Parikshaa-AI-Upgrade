#include <bits/stdc++.h>
using namespace std;

// The hash of the statement: a number from 0 to 9940.
int code(const string& key) {
    long long h = 0;
    for (char c : key) {
        h += c;
        h = h * h * h % 9941;
    }
    return h;
}

// A receipt that changes its partition, with the partition before and after.
struct Move {
    string key;
    int from, to;
};

class Partitions {
    int count;
    vector<string> keys;  // in the order of the first put
    unordered_map<string, int> home;

public:
    Partitions(int count) : count(count) {}

    int put(const string& key) {
        auto [receipt, added] = home.try_emplace(key, code(key) % count);
        if (added) keys.push_back(key);
        return receipt->second;
    }

    vector<Move> resize(int count) {
        this->count = count;
        vector<Move> moves;
        for (const string& key : keys) {
            int& partition = home[key];
            int to = code(key) % count;
            if (to == partition) continue;
            moves.push_back({key, partition, to});
            partition = to;
        }
        return moves;
    }

    vector<int> loads() {
        vector<int> result(count);
        for (const auto& [key, partition] : home) result[partition]++;
        return result;
    }
};

// ---- The program around your class. ----
int main() {
    int q, count;
    cin >> q >> count;
    Partitions store(count);
    set<string> keys;
    for (int i = 1; i < q; i++) {
        string kind, key;
        cin >> kind;
        if (kind == "put") {
            cin >> key;
            keys.insert(key);
            cout << key << " " << store.put(key) << "\n";
        } else if (kind == "resize") {
            cin >> count;
            vector<Move> moves = store.resize(count);
            for (const Move& m : moves) cout << m.key << " " << m.from << " -> " << m.to << "\n";
            cout << "moved " << moves.size() << " of " << keys.size() << "\n";
        } else {
            cout << "loads";
            for (int load : store.loads()) cout << " " << load;
            cout << "\n";
        }
    }
}
