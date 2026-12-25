#include <bits/stdc++.h>
using namespace std;

// ops: {kind, x}; x is 0 for 'S'. Return the answers of the S events.
vector<int> serveTokens(const vector<pair<char, int>>& ops) {
    deque<int> front, back;
    vector<int> served;
    for (auto& [kind, x] : ops) {
        if (kind == 'J') back.push_back(x);
        else if (kind == 'U') front.push_back(x);
        else if (front.empty()) served.push_back(-1);
        else {
            served.push_back(front.front());
            front.pop_front();
        }
        if (front.size() > back.size() + 1) {
            back.push_front(front.back());
            front.pop_back();
        } else if (front.size() < back.size()) {  // viz: event
            front.push_back(back.front());
            back.pop_front();
        }
    }
    return served;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<char, int>> ops(q, {'S', 0});
    for (auto& op : ops) {
        cin >> op.first;
        if (op.first != 'S') cin >> op.second;
    }
    for (int v : serveTokens(ops)) cout << v << ' ';
    cout << '\n';
    return 0;
}
