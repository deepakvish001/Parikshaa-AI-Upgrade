#include <bits/stdc++.h>
using namespace std;

// queries holds {word, t}. Return the answers of the "ask" requests.
vector<int> nextTrains(const vector<pair<string, int>>& queries) {
    set<int> times;
    vector<int> answers;
    for (const auto& [op, t] : queries) {
        if (op == "add") times.insert(t);
        else if (op == "cancel") times.erase(t);
        else if (times.empty()) answers.push_back(-1);
        else {
            auto it = times.lower_bound(t);  // viz: look
            answers.push_back(it == times.end() ? *times.begin() : *it);
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<string, int>> queries(q);
    for (auto& [op, t] : queries) cin >> op >> t;
    for (int answer : nextTrains(queries)) cout << answer << '\n';
    return 0;
}
