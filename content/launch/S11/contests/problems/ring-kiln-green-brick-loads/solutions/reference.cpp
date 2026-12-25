#include <bits/stdc++.h>
using namespace std;

// cap has n numbers, loads holds (l, r) with chambers from 1. Return the number placed.
int maxLoads(int n, const vector<int>& cap, const vector<pair<int, int>>& loads) {
    vector<vector<int>> starts(n);
    for (auto [l, r] : loads) starts[l - 1].push_back((r - l + n) % n);
    priority_queue<int, vector<int>, greater<int>> waiting;
    int done = 0;
    for (int step = 0; step < 2 * n; step++) {
        int i = step % n;
        for (int length : starts[i]) waiting.push(step + length);
        while (!waiting.empty() && waiting.top() < step) waiting.pop();
        int room = cap[i];
        while (room > 0 && !waiting.empty()) {
            waiting.pop();  // viz: put
            room--;
            if (step >= n) done++;
        }
    }
    return done;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> cap(n);
    for (int& c : cap) cin >> c;
    vector<pair<int, int>> loads(m);
    for (auto& p : loads) cin >> p.first >> p.second;
    cout << maxLoads(n, cap, loads) << '\n';
    return 0;
}
