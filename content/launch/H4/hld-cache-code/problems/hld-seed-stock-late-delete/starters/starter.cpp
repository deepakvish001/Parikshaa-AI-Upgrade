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
public:
    StockServer(Shared& shared, int life) {
        // TODO: the shared cache, your local cache, and what the server has seen
    }

    optional<Copy> read(int now, const string& seed) {
        return nullopt;
    }

    void answer(int now, const string& seed, int packets, int version) {
    }

    void message(int now, const string& seed, int version) {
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
