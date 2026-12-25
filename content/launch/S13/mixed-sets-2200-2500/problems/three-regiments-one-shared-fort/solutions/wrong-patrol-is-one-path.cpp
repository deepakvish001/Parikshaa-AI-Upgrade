#include <bits/stdc++.h>
using namespace std;

long long trios(long long a) { return a * (a - 1) * (a - 2) / 6; }

// road[i] < i is joined to i for i = 2..n, g[1..n] are the regiments. Return the count.
long long meetingTrios(int n, const vector<int>& road, const vector<int>& g) {
    vector<int> below(n + 1, 1), place(n + 1, 0), nextFree(n + 1, 1), up(n, 0), turn(n, 0);
    for (int i = n; i > 1; i--) below[road[i]] += below[i];
    for (int i = 2; i <= n; i++) {
        int p = road[i];
        place[i] = nextFree[p];
        nextFree[p] += below[i];
        nextFree[i] = place[i] + 1;
        up[place[i]] = place[p];
    }
    for (int i = 1; i <= n; i++) turn[place[i]] = g[i];
    vector<vector<int>> forts(n + 1), low(1, up);
    for (int t = 0; t < n; t++) forts[turn[t]].push_back(t);
    for (int span = 1; 2 * span <= n; span *= 2) {
        const vector<int>& old = low.back();
        vector<int> row(n - 2 * span + 1);
        for (int t = 0; t < (int)row.size(); t++) row[t] = min(old[t], old[t + span]);
        low.push_back(row);
    }
    vector<long long> roads(n, 0), tops(n, 0);
    for (const auto& own : forts) {
        if (own.empty()) continue;
        int top = own[0];
        roads[top]++;
        for (size_t i = max<size_t>(own.size(), 2) - 1; i < own.size(); i++) {
            int last = own[0], t = own[i], j = 31 - __builtin_clz(t - last);
            int meet = min(low[j][last + 1], low[j][t + 1 - (1 << j)]);
            roads[t]++;
            roads[meet]--;
            top = min(top, meet);
        }
        roads[top]--, tops[top]++;  // viz: regiment
    }
    long long answer = 0;
    for (int t = n - 1; t >= 0; t--) {
        if (t > 0) roads[up[t]] += roads[t];
        answer += trios(roads[t] + tops[t]) - trios(roads[t]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> road(n + 1, 0), g(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> road[i];
    for (int i = 1; i <= n; i++) cin >> g[i];
    cout << meetingTrios(n, road, g) << '\n';
    return 0;
}
