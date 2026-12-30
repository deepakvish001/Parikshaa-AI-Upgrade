#include <bits/stdc++.h>
using namespace std;

struct Server {
    string name;
    int weight;
};

class Weighted {
public:
    Weighted(const vector<Server>& servers) {
        // TODO: the weights, and a score for each server
    }

    optional<string> pick() {
        return nullopt;
    }

    void change(const string& name, int weight) {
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
