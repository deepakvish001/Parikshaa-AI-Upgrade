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

// A server and its number of points on the circle.
struct Server {
    string name;
    int points;
};

class Ring {
    public:
        Ring(int size, const vector<Server>& servers) {
            // TODO: put the points of all servers on the circle
        }

        string owner(const string& key) {
            return "nobody";
        }

        int share(const string& name) {
            return 0;
        }
};

// ---- The program around your class. ----
int main() {
    int q, size, n;
    cin >> q >> size >> n;
    vector<Server> servers(n);
    for (Server& server : servers) cin >> server.name >> server.points;
    Ring ring(size, servers);
    for (int i = 1 + n; i < q; i++) {
        string kind, word;
        cin >> kind >> word;
        if (kind == "find") cout << word << " " << ring.owner(word) << "\n";
        else cout << word << " holds " << ring.share(word) << "\n";
    }
}
