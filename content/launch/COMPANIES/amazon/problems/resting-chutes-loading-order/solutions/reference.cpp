#include <bits/stdc++.h>
using namespace std;

// chutes[i] lists priorities from front to back. order receives chute numbers; return the last minute.
long long loadingOrder(const vector<vector<int>>& chutes, int c, vector<int>& order) {
    priority_queue<pair<int, int>> ready;
    for (int i = 0; i < (int)chutes.size(); i++)
        if (!chutes[i].empty()) ready.push({chutes[i][0], -i});
    queue<pair<long long, int>> resting;
    vector<int> taken(chutes.size(), 0);
    long long minute = 0;
    while (!ready.empty() || !resting.empty()) {
        minute++;
        if (ready.empty() && resting.front().first > minute) minute = resting.front().first;
        while (!resting.empty() && resting.front().first <= minute) {
            int j = resting.front().second;
            resting.pop();
            ready.push({chutes[j][taken[j]], -j});
        }
        int i = -ready.top().second;
        ready.pop();
        order.push_back(i + 1);  // viz: take
        taken[i]++;
        if (taken[i] < (int)chutes[i].size()) resting.push({minute + c + 1, i});
    }
    return minute;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, c;
    cin >> q >> c;
    vector<vector<int>> chutes(q);
    for (auto& line : chutes) {
        int s;
        cin >> s;
        line.resize(s);
        for (int& p : line) cin >> p;
    }
    vector<int> order;
    long long minute = loadingOrder(chutes, c, order);
    cout << minute << '\n';
    for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
