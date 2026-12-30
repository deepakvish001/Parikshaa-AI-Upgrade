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
    int size, points;
    set<pair<int, string>> stands;  // position and server
    map<string, string> home;       // account -> owner, in order of the keys

    string owner(const string& key) {
        auto stand = stands.lower_bound({spot(key, size), ""});
        return (stand != stands.end() ? stand : stands.begin())->second;
    }

    // Give each account to its owner of now, and say which ones changed hands.
    vector<Move> settle() {
        vector<Move> moves;
        for (auto& [key, server] : home) {
            string to = owner(key);
            if (to == server) continue;
            moves.push_back({key, server, to});
            server = to;
        }
        return moves;
    }

public:
    Ring(int size, int points) : size(size), points(points) {}

    vector<Move> join(const string& name) {
        for (int i = 1; i <= points; i++) stands.insert({spot(to_string(i) + "#" + name, size), name});
        return settle();
    }

    vector<Move> leave(const string& name) {
        for (int i = 1; i <= points; i++) stands.erase({spot(to_string(i) + "#" + name, size), name});
        return settle();
    }

    string put(const string& key) {
        auto found = home.find(key);
        return found != home.end() ? found->second : home[key] = owner(key);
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
