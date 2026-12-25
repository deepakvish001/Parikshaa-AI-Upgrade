#include <bits/stdc++.h>
using namespace std;

// Each event is {kind, a, b} (b is 0 for kinds 1 and 4). Return one list per look.
vector<vector<int>> feed(int n, const vector<array<int, 3>>& events) {
    vector<vector<int>> posts(n + 1);
    vector<unordered_set<int>> follows(n + 1);
    vector<vector<int>> out;
    int number = 0;
    for (auto [kind, a, b] : events) {
        if (kind == 1) {
            posts[a].push_back(++number);  // viz: post
        } else if (kind == 2) {
            if (a != b) follows[a].insert(b);  // viz: follow
        } else if (kind == 3) {
            follows[a].erase(b);
        } else {
            priority_queue<array<int, 3>> heads;
            auto offer = [&](int who) {
                if (!posts[who].empty()) heads.push({posts[who].back(), who, (int)posts[who].size() - 1});
            };
            offer(a);
            for (int who : follows[a]) offer(who);
            vector<int> top;
            while (!heads.empty() && top.size() < 10) {
                auto [value, who, i] = heads.top();
                heads.pop();
                top.push_back(value);
                if (i) heads.push({posts[who][i - 1], who, i - 1});
            }
            out.push_back(top);  // viz: look
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> events(q);
    for (auto& e : events) {
        e[2] = 0;
        cin >> e[0] >> e[1];
        if (e[0] == 2 || e[0] == 3) cin >> e[2];
    }
    for (auto& top : feed(n, events)) {
        if (top.empty()) cout << -1;
        for (int x : top) cout << x << ' ';
        cout << '\n';
    }
    return 0;
}
