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

// A bus that was placed again, and its new server.
struct Move {
    string bus, server;
};

class Balancer {
    public:
        Balancer(int size, int points, int extra) {
            // TODO: the settings, no servers, no buses
        }

        void up(const string& name) {
        }

        string connect(const string& bus) {
            return "nobody";
        }

        void close(const string& bus) {
        }

        vector<Move> down(const string& name) {
            return {};
        }
};

// ---- The program around your class. ----
int main() {
    int q, size, points, extra;
    cin >> q >> size >> points >> extra;
    Balancer balancer(size, points, extra);
    for (int i = 1; i < q; i++) {
        string kind, word;
        cin >> kind >> word;
        if (kind == "up") {
            balancer.up(word);
        } else if (kind == "connect") {
            cout << word << " " << balancer.connect(word) << "\n";
        } else if (kind == "close") {
            balancer.close(word);
        } else {
            vector<Move> moves = balancer.down(word);
            for (const Move& m : moves) cout << m.bus << " -> " << m.server << "\n";
            cout << "moved " << moves.size() << "\n";
        }
    }
}
