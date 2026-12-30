#include <bits/stdc++.h>
using namespace std;

// The hash of the statement: a position from 0 to size - 1.
int spot(const string& text, int size) {
    long long h = 0;
    for (char c : text) {
        h += c;
        h = h * h * h % size;
    }

    return h;
}

// An account that changes its owner, with the server before and after.
struct Move {
    string key, from, to;
};

class Ring {
    public:
        Ring(int size, int points) {
            // TODO: an empty circle, no accounts
        }

        vector<Move> join(const string& name) {
            return {};
        }

        vector<Move> leave(const string& name) {
            return {};
        }

        string put(const string& key) {
            return "nobody";
        }
};

// ---- The program around your class. ----
int main() {
    int q, size, points;
    cin >> q >> size >> points;
    Ring ring(size, points);
    for (int i = 1; i < q; i++) {
        string kind, word;
        cin >> kind >> word;
        if (kind == "put") {
            cout << word << " " << ring.put(word) << "\n";
            continue;
        }
        vector<Move> moves = kind == "join" ? ring.join(word) : ring.leave(word);
        for (const Move& m : moves) cout << m.key << " " << m.from << " -> " << m.to << "\n";
        cout << "moved " << moves.size() << "\n";
    }
}
