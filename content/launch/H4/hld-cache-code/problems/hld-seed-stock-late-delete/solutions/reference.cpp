#include <bits/stdc++.h>
using namespace std;

struct Copy {
    int packets, version;
};

// The cache that all servers use.
class Shared {
    unordered_map<string, Copy> copies;

public:
    optional<Copy> get(const string& seed) const {
        auto it = copies.find(seed);
        if (it == copies.end()) return nullopt;
        return it->second;
    }

    void put(const string& seed, int packets, int version) { copies[seed] = {packets, version}; }

    void remove(const string& seed) { copies.erase(seed); }
};

class StockServer {
    struct Local {
        Copy copy;
        int end;
    };

    Shared& shared;
    int life;
    unordered_map<string, Local> local;
    unordered_map<string, int> seen;  // seed: the highest version seen

    // Remembers the version; true if a copy with it is not old.
    bool see(const string& seed, int version) {
        int& highest = seen[seed];
        highest = max(highest, version);
        return version == highest;
    }

public:
    StockServer(Shared& shared, int life) : shared(shared), life(life) {}

    optional<Copy> read(int now, const string& seed) {
        auto mine = local.find(seed);
        if (mine != local.end() && now < mine->second.end && see(seed, mine->second.copy.version)) return mine->second.copy;
        optional<Copy> copy = shared.get(seed);
        if (!copy || !see(seed, copy->version)) return nullopt;
        local[seed] = {*copy, now + life};
        return copy;
    }

    void answer(int now, const string& seed, int packets, int version) {
        if (auto copy = shared.get(seed)) see(seed, copy->version);
        if (!see(seed, version)) return;
        shared.put(seed, packets, version);
        local[seed] = {{packets, version}, now + life};
    }

    void message(int, const string& seed, int version) {
        see(seed, version);
        auto copy = shared.get(seed);
        if (copy && !see(seed, copy->version)) shared.remove(seed);
    }
};

// ---- The program around your class. ----
struct Question {
    int server;
    string seed;
    Copy found;
};

int main() {
    int q, count, life;
    cin >> q >> count >> life;
    Shared shared;
    vector<StockServer> servers;
    for (int i = 0; i < count; i++) servers.emplace_back(shared, life);
    map<string, Copy> database;
    map<string, Question> asking;
    for (int i = 1; i < q; i++) {
        string kind, name, seed;
        int now, server, number;
        cin >> kind >> now;
        if (kind == "stock") {
            cin >> seed >> number;
            database[seed] = {number, database[seed].version + 1};
        } else if (kind == "read") {
            cin >> name >> server >> seed;
            optional<Copy> found = servers[server - 1].read(now, seed);
            if (found) {
                cout << name << " " << found->packets << " v" << found->version << "\n";
            } else {
                asking[name] = {server - 1, seed, database[seed]};
                cout << name << " asks database\n";
            }
        } else if (kind == "message") {
            cin >> server >> seed >> number;
            servers[server - 1].message(now, seed, number);
        } else {
            cin >> name;
            if (!asking.count(name)) continue;
            auto& [at, about, found] = asking[name];
            servers[at].answer(now, about, found.packets, found.version);
            cout << name << " " << found.packets << " v" << found.version << "\n";
        }
    }
}
