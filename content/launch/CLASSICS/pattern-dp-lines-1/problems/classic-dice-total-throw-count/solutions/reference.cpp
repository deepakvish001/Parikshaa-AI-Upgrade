#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

// Return the number of throws of n dice with k faces that total t, modulo MOD.
long long countThrows(int n, int k, int t) {
    vector<long long> prev(t + 1, 0), cur(t + 1, 0);
    prev[0] = 1;
    for (int die = 1; die <= n; die++) {
        fill(cur.begin(), cur.end(), 0);
        long long window = 0;
        for (int s = 1; s <= min(t, die * k); s++) {
            window += prev[s - 1];
            if (s > k) window -= prev[s - k - 1];
            cur[s] = window % MOD;  // viz: cell
        }
        prev = cur;
    }
    return prev[t];
}

int main() {
    int n, k, t;
    cin >> n >> k >> t;
    cout << countThrows(n, k, t) << '\n';
    return 0;
}
