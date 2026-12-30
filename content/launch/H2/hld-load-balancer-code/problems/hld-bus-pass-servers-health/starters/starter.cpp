#include <bits/stdc++.h>
using namespace std;

class Healthy {
public:
    Healthy(const vector<string>& names, int n, int m) {
        // TODO: the turn, and what you know of each server
    }

    void check(const string& name, bool ok) {
    }

    string pick() {
        return "";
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
