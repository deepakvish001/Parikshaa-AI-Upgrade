#include <bits/stdc++.h>
using namespace std;

// What one server said in a sync: `said` is what its `report` returned.
struct Report {
    int number;
    vector<long long> said;
};

class Server {
public:
    Server(int number, int n, int limit, int window) {
        // TODO: the settings, and what this server knows
    }

    bool allow(int now) {
        return true;
    }

    vector<long long> report(int now) {
        return {};
    }

    void learn(int now, const vector<Report>& reports) {
    }
};

// ---- The program around your class. ----
int main() {
    string line;
    getline(cin, line);
    int q = stoi(line), n, limit, window;
    getline(cin, line);
    istringstream(line) >> n >> limit >> window;
    vector<Server> servers;
    for (int i = 0; i < n; i++) servers.emplace_back(i, n, limit, window);
    for (int i = 1; i < q; i++) {
        getline(cin, line);
        istringstream words(line);
        string kind;
        int now, number;
        words >> kind >> now;
        if (kind == "pay") {
            words >> number;
            cout << number << (servers[number].allow(now) ? " sent\n" : " refused\n");
            continue;
        }
        vector<Report> reports;
        while (words >> number) reports.push_back({number, servers[number].report(now)});
        for (const Report& r : reports) servers[r.number].learn(now, reports);
    }
}
