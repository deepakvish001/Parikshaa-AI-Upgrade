#include <bits/stdc++.h>
using namespace std;

// gas is indexed 1..n. Return the smallest total cost.
long long cheapestClearing(int n, int k, long long setup, const vector<int>& price, const vector<int>& gas) {
    vector<long long> cost(n + 1, 0);
    vector<int> seen(k, 0), recent(k), order(k);
    for (int g = 0; g < k; g++) recent[g] = g;
    vector<vector<int>> wait(k + 1, vector<int>(n));
    vector<int> head(k + 1, 0), tail(k + 1, 0);
    for (int i = 1; i <= n; i++) {
        int now = gas[i], used = 0;
        for (int g : recent) if (now >> g & 1) order[used++] = g, seen[g] = i;
        for (int g : recent) if (!(now >> g & 1)) order[used++] = g;
        swap(order, recent);
        long long best = LLONG_MAX;
        for (int f = 0; f <= k; f++) {
            long long rate = price[f];
            vector<int>& q = wait[f];
            long long key = cost[i - 1] - rate * (i - 1);
            while (tail[f] > head[f] && cost[q[tail[f] - 1]] - rate * q[tail[f] - 1] >= key) tail[f]--;
            q[tail[f]++] = i - 1;
            int left = f < k ? seen[recent[f]] : 0;
            while (head[f] < tail[f] && q[head[f]] < left) head[f]++;
            if (head[f] == tail[f]) continue;
            int j = q[head[f]];
            best = min(best, cost[j] + rate * (i - j));
        }
        cost[i] = best + setup;  // viz: close
    }
    return cost[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long setup;
    cin >> n >> k >> setup;
    vector<int> price(k + 1), gas(n + 1, 0);
    for (int& x : price) cin >> x;
    for (int i = 1; i <= n; i++) cin >> gas[i];
    cout << cheapestClearing(n, k, setup, price, gas) << '\n';
    return 0;
}
