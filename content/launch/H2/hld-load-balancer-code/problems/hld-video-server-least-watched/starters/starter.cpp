#include <bits/stdc++.h>
using namespace std;

class LeastBusy {
public:
    LeastBusy(const vector<string>& names, int limit) {
        // TODO: the servers, and the lessons that still run
    }

    optional<string> start(int now, int minutes) {
        return nullopt;
    }
};

// ---- The program around your class. ----
int main() {
    string line, name;
    getline(cin, line);
    int q = stoi(line), limit, now, minutes;
    getline(cin, line);
    istringstream words(line);
    words >> limit;
    vector<string> names;
    while (words >> name) names.push_back(name);
    LeastBusy balancer(names, limit);
    for (int i = 1; i < q; i++) {
        cin >> now >> minutes;
        cout << balancer.start(now, minutes).value_or("full") << "\n";
    }
}
