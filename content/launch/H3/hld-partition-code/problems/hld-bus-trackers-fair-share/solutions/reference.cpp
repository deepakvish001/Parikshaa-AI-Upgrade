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
    struct Seat {
        string server;
        int turn;
    };

    int size, points, extra;
    int turns = 0;                  // buses placed so far, so the earliest has the smallest turn
    set<pair<int, string>> stands;  // position and server
    map<string, int> load;
    unordered_map<string, Seat> seats;

public:
    Balancer(int size, int points, int extra) : size(size), points(points), extra(extra) {}

    void up(const string& name) {
        load[name] = 0;
        for (int i = 1; i <= points; i++) stands.insert({spot(to_string(i) + "#" + name, size), name});
    }

    string connect(const string& bus) {
        auto found = seats.find(bus);
        if (found != seats.end()) return found->second.server;
        int share = (100 + extra) * ((int)seats.size() + 1);
        int whole = 100 * (int)load.size();
        int cap = (share + whole - 1) / whole;
        auto stand = stands.lower_bound({spot(bus, size), ""});
        while (stand == stands.end() || load[stand->second] >= cap) {
            if (stand == stands.end()) stand = stands.begin();
            else stand++;
        }
        seats[bus] = {stand->second, turns++};
        load[stand->second]++;
        return stand->second;
    }

    void close(const string& bus) {
        auto found = seats.find(bus);
        if (found == seats.end()) return;
        load[found->second.server]--;
        seats.erase(found);
    }

    vector<Move> down(const string& name) {
        for (int i = 1; i <= points; i++) stands.erase({spot(to_string(i) + "#" + name, size), name});
        load.erase(name);
        map<int, string> lost;  // by their turns
        for (const auto& [bus, seat] : seats)
            if (seat.server == name) lost[seat.turn] = bus;
        for (const auto& [turn, bus] : lost) seats.erase(bus);
        vector<Move> moves;
        for (const auto& [turn, bus] : lost) moves.push_back({bus, connect(bus)});
        return moves;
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
