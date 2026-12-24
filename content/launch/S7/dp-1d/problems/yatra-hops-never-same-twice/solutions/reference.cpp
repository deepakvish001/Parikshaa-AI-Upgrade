#include <bits/stdc++.h>
using namespace std;

// fee[i] is the fee of halt i, for i = 1..n; fee[0] is 0.
long long cheapestYatra(const vector<int>& fee) {
    int n = (int)fee.size() - 1;
    const long long big = 1000000000000000000LL;
    vector<array<long long, 3>> cost(n + 1, {big, big, big});
    cost[0] = {0, 0, 0};
    for (int i = 1; i <= n; i++) {
        for (int d = 0; d < 3; d++) {
            int j = i - d - 1;
            if (j >= 0) cost[i][d] = fee[i] + min(cost[j][(d + 1) % 3], cost[j][(d + 2) % 3]);  // viz: halt
        }
    }
    return min({cost[n][0], cost[n][1], cost[n][2]});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> fee(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> fee[i];
    cout << cheapestYatra(fee) << '\n';
    return 0;
}
