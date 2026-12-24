#include <bits/stdc++.h>
using namespace std;

// fee[i] is the fee of stop i, for i = 1..n; fee[0] is 0.
long long cheapestTrip(int n, int a, int b, const vector<int>& fee) {
    const long long big = 1000000000000000000LL;
    vector<long long> cost(n + 1, big);
    cost[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long best = big;
        if (i >= a) best = cost[i - a];
        if (i >= b) best = min(best, cost[i - b]);
        if (best < big) cost[i] = best + fee[i];  // viz: stop
    }
    return cost[n] < big ? cost[n] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b;
    cin >> n >> a >> b;
    vector<int> fee(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> fee[i];
    cout << cheapestTrip(n, a, b, fee) << '\n';
    return 0;
}
