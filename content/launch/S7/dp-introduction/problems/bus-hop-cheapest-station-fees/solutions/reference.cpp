#include <bits/stdc++.h>
using namespace std;

int cheapestRide(const vector<int>& fee) {
    vector<int> cost = fee;
    int n = cost.size();
    if (n > 1) cost[1] += cost[0];
    for (int i = 2; i < n; i++) {
        cost[i] += min(cost[i - 1], cost[i - 2]);  // viz: stop
    }
    return cost[n - 1];
}

int main() {
    int n;
    cin >> n;
    vector<int> fee(n);
    for (int& x : fee) cin >> x;
    cout << cheapestRide(fee) << '\n';
    return 0;
}
