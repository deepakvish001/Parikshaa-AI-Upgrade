#include <bits/stdc++.h>
using namespace std;

using Cost = long long;

// price[1..k], rock[1..n-1]; index 0 is not used
long long leastLining(int n, int k, const vector<int>& price, const vector<int>& rock) {
    const Cost INF = numeric_limits<Cost>::max() / 4;
    vector<int> primes;
    vector<char> crossed(k + 1, 0);
    for (int p = 2; p <= k; p++) {
        if (crossed[p]) continue;
        primes.push_back(p);
        for (long long q = (long long)p * p; q <= k; q += p) crossed[q] = 1;
    }
    vector<vector<Cost>> best(k + 1), exact(k + 1);
    for (int size = k; size >= 1; size--) {
        int parts = n / size;
        vector<Cost> row(parts + 1, INF);  // row[t]: the lowest t * size metres, all lengths multiples of size
        for (int p : primes) {
            if ((long long)p * size > k) break;
            const vector<Cost>& from = exact[p * size];
            for (int t = 1; t * p <= parts; t++) row[t * p] = min(row[t * p], from[t]);
        }
        vector<Cost> own(parts + 1, INF);
        own[1] = price[size];
        row[1] = min(row[1], (Cost)price[size]);
        for (int t = 2; t <= parts; t++) {
            Cost now = price[size] + rock[n - (t - 1) * size] + row[t - 1];
            own[t] = now;
            row[t] = min(row[t], now);
        }
        best[size] = row;
        exact[size] = own;
    }
    return best[1][n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> price(k + 1, 0), rock(n + 1, 0);
    for (int i = 1; i <= k; i++) cin >> price[i];
    for (int i = 1; i < n; i++) cin >> rock[i];
    cout << leastLining(n, k, price, rock) << '\n';
    return 0;
}
