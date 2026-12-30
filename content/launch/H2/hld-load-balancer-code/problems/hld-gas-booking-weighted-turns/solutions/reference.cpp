#include <bits/stdc++.h>
using namespace std;

struct Server {
    string name;
    int weight;
};

class Weighted {
    vector<Server> servers;
    vector<int> scores;

public:
    Weighted(const vector<Server>& servers) : servers(servers), scores(servers.size(), 0) {}

    optional<string> pick() {
        int total = 0;
        for (const Server& server : servers) total += server.weight;
        if (total == 0) return nullopt;
        size_t best = 0;
        for (size_t i = 0; i < servers.size(); i++) {
            scores[i] += servers[i].weight;
            if (scores[i] > scores[best]) best = i;
        }
        scores[best] -= total;
        return servers[best].name;
    }

    void change(const string& name, int weight) {
        for (Server& server : servers)
            if (server.name == name) server.weight = weight;
        fill(scores.begin(), scores.end(), 0);
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    string line, word, name;
    getline(cin, line);
    q = stoi(line);
    getline(cin, line);
    istringstream words(line);
    vector<Server> servers;
    int weight, k;
    while (words >> name >> weight) servers.push_back({name, weight});
    Weighted balancer(servers);
    for (int i = 1; i < q; i++) {
        cin >> word;
        if (word == "weight") {
            cin >> name >> weight;
            balancer.change(name, weight);
            continue;
        }
        cin >> k;
        for (int j = 0; j < k; j++) cout << (j > 0 ? " " : "") << balancer.pick().value_or("none");
        cout << "\n";
    }
}
