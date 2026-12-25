#include <bits/stdc++.h>
using namespace std;

// to[i] and cost[i] for i = 1..n. Return {pulses, total cost}.
pair<int, long long> cheapestPulses(int n, const vector<int>& to, const vector<int>& cost) {
    vector<char> fed(n + 1, 0), seen(n + 1, 0);
    for (int i = 1; i <= n; i++) fed[to[i]] = 1;
    int pulses = 0;
    long long total = 0;
    for (int start = 1; start <= n; start++) {
        if (fed[start]) continue;
        pulses++;
        total += cost[start];
        for (int x = start; !seen[x]; x = to[x]) {
            seen[x] = 1;  // viz: tail
        }
    }
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int cheapest = cost[start];
        for (int x = start; !seen[x]; x = to[x]) {
            seen[x] = 1;  // viz: loop
            if (cost[x] < cheapest) cheapest = cost[x];
        }
        pulses++;
        total += cheapest;
    }
    return {pulses, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> to(n + 1, 0), cost(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> to[i];
    for (int i = 1; i <= n; i++) cin >> cost[i];
    auto answer = cheapestPulses(n, to, cost);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
