#include <bits/stdc++.h>
using namespace std;

int leastMinutes(int n, int a, int b, int c) {
    vector<int> cost(n + 1, 0);
    for (int x = 2; x <= n; x++) {
        int best = 2000000000;
        if (x % 2 == 0) best = min(best, cost[x / 2] + b);
        if (x % 3 == 0) best = min(best, cost[x / 3] + c);
        if (best == 2000000000) best = cost[x - 1] + a;
        cost[x] = best;  // viz: count
    }
    return cost[n];
}

int main() {
    int n, a, b, c;
    cin >> n >> a >> b >> c;
    cout << leastMinutes(n, a, b, c) << '\n';
    return 0;
}
