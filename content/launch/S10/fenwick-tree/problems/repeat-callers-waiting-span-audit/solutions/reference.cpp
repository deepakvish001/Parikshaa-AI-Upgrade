#include <bits/stdc++.h>
using namespace std;

// log: the n house numbers. asks: (l, r), positions from 1. Return the answers.
vector<long long> waitingSpan(int n, const vector<int>& log, const vector<pair<int, int>>& asks) {
    vector<vector<pair<int, int>>> byRight(n + 1);
    for (int k = 0; k < (int)asks.size(); k++) byRight[asks[k].second].push_back({asks[k].first, k});
    vector<long long> tree(n + 1, 0), answer(asks.size());
    vector<int> seen(100001, 0);
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        int house = log[i - 1], p = seen[house];
        if (p) {
            int gap = i - p;
            total += gap;  // viz: gap
            for (int j = p; j <= n; j += j & -j) tree[j] += gap;
        }
        seen[house] = i;
        for (auto& ask : byRight[i]) {
            long long before = 0;
            for (int j = ask.first - 1; j; j &= j - 1) before += tree[j];
            answer[ask.second] = total - before;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> log(n);
    for (int& x : log) cin >> x;
    vector<pair<int, int>> asks(q);
    for (auto& a : asks) cin >> a.first >> a.second;
    for (long long x : waitingSpan(n, log, asks)) cout << x << ' ';
    cout << '\n';
    return 0;
}
