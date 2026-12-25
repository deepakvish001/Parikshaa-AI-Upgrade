#include <bits/stdc++.h>
using namespace std;

// ships holds {a, d}. Return {ships that leave, busiest dock}.
pair<int, int> portReport(int k, int w, const vector<pair<int, int>>& ships) {
    priority_queue<int, vector<int>, greater<int>> freeDocks;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> busy;
    for (int i = 1; i <= k; i++) freeDocks.push(i);
    vector<int> served(k + 1, 0);
    int left = 0;
    for (auto [a, d] : ships) {
        while (!busy.empty() && busy.top().first <= a) {
            freeDocks.push(busy.top().second);
            busy.pop();
        }
        int dock;
        long long end;
        if (!freeDocks.empty()) {
            dock = freeDocks.top();
            freeDocks.pop();
            end = (long long)a + d;
        } else {
            if (busy.top().first - a >= w) {
                left++;
                continue;
            }
            dock = busy.top().second;
            end = busy.top().first + d;
            busy.pop();
        }
        busy.push({end, dock});
        served[dock]++;  // viz: take
    }
    int best = 1;
    for (int i = 2; i <= k; i++)
        if (served[i] > served[best]) best = i;
    return {left, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, w;
    cin >> n >> k >> w;
    vector<pair<int, int>> ships(n);
    for (auto& s : ships) cin >> s.first >> s.second;
    auto [left, dock] = portReport(k, w, ships);
    cout << left << ' ' << dock << '\n';
    return 0;
}
