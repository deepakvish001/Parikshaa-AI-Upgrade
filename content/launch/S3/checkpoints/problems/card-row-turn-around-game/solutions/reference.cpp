#include <bits/stdc++.h>
using namespace std;

vector<int> playRow(int q, const vector<pair<char, int>>& commands) {
    deque<int> row;
    bool turned = false;
    vector<int> said;
    for (int i = 0; i < q; i++) {
        auto [kind, x] = commands[i];
        if (kind == 'A') {
            if (turned) {
                row.push_front(x);  // viz: add
            } else {
                row.push_back(x);  // viz: add2
            }
        } else if (kind == 'F') {
            turned = !turned;  // viz: flip
        } else if (row.empty()) {
            said.push_back(-1);
        } else {
            said.push_back(turned ? row.back() : row.front());  // viz: take
            if (turned) row.pop_back();
            else row.pop_front();
        }
    }
    return said;
}

int main() {
    int q;
    cin >> q;
    vector<pair<char, int>> commands(q, {' ', 0});
    for (auto& command : commands) {
        cin >> command.first;
        if (command.first == 'A') cin >> command.second;
    }
    for (int number : playRow(q, commands)) cout << number << '\n';
    return 0;
}
