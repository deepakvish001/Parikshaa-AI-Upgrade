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
    int size;
    map<int, string> at;  // position of a point -> its server
    map<string, int> held;

public:
    Ring(int size, const vector<Server>& servers) : size(size) {
        for (const auto& [name, points] : servers) {
            for (int i = 1; i <= points; i++) {
                string& owner = at.try_emplace(spot(to_string(i) + "#" + name, size), name).first->second;
                owner = min(owner, name);
            }
        }
        int before = at.rbegin()->first - size;
        for (const auto& [place, name] : at) {
            held[name] += place - before;
            before = place;
        }
    }

    string owner(const string& key) {
        auto point = at.lower_bound(spot(key, size));
        return (point != at.end() ? point : at.begin())->second;
    }

    int share(const string& name) {
        auto found = held.find(name);
        return found != held.end() ? found->second : 0;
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
