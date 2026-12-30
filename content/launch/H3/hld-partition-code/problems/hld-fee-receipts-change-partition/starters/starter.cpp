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
    public:
        Partitions(int count) {
            // TODO: the count, and what is stored
        }

        int put(const string& key) {
            return 0;
        }

        vector<Move> resize(int count) {
            return {};
        }

        vector<int> loads() {
            return {};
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
