#include <bits/stdc++.h>
using namespace std;

class Healthy {
    struct Server {
        string name;
        bool inside = true;
        int against = 0;  // answers in a row that speak against its state
    };

    vector<Server> servers;
    int n, m;
    size_t turn = 0;

public:
    Healthy(const vector<string>& names, int n, int m) : n(n), m(m) {
        for (const string& name : names) servers.push_back({name});
    }

    void check(const string& name, bool ok) {
        Server& server = *find_if(servers.begin(), servers.end(), [&](const Server& s) { return s.name == name; });
        if (ok == server.inside) {
            server.against = 0;
            return;
        }
        server.against++;
        if (server.against == (server.inside ? n : m)) {
            server.inside = !server.inside;
            server.against = 0;
        }
    }

    string pick() {
        bool nobody = none_of(servers.begin(), servers.end(), [](const Server& s) { return s.inside; });
        size_t place = turn;
        while (!nobody && !servers[place].inside) place = (place + 1) % servers.size();
        turn = (place + 1) % servers.size();
        return servers[place].name;
    }
};

// ---- The program around your class. ----
int main() {
    string line, name, word;
    getline(cin, line);
    int q = stoi(line), n, m;
    getline(cin, line);
    istringstream words(line);
    words >> n >> m;
    vector<string> names;
    while (words >> name) names.push_back(name);
    Healthy servers(names, n, m);
    for (int i = 1; i < q; i++) {
        cin >> word;
        if (word == "pass") {
            cout << servers.pick() << "\n";
            continue;
        }
        cin >> name;
        servers.check(name, word == "good");
    }
}
