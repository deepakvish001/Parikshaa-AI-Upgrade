#include <bits/stdc++.h>
using namespace std;

// rules holds {a, b}: job b waits for job a. Jobs are 1..n, time[0] is job 1.
long long readyTime(int n, const vector<int>& time, const vector<pair<int, int>>& rules) {
    vector<vector<int>> after(n);
    vector<int> waiting(n, 0), order;
    for (auto [a, b] : rules) {
        after[a - 1].push_back(b - 1);
        waiting[b - 1]++;
    }
    vector<long long> start(n, 0), finish(n, 0);
    for (int i = 0; i < n; i++)
        if (waiting[i] == 0) order.push_back(i);
    long long best = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int job = order[head];
        finish[job] = start[job] + time[job];  // viz: job
        best = max(best, finish[job]);
        for (int other : after[job]) {
            start[other] = max(start[other], finish[job]);
            if (--waiting[other] == 0) order.push_back(other);
        }
    }
    return (int)order.size() == n ? best : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> time(n);
    for (int& x : time) cin >> x;
    vector<pair<int, int>> rules(m);
    for (auto& [a, b] : rules) cin >> a >> b;
    cout << readyTime(n, time, rules) << '\n';
    return 0;
}
