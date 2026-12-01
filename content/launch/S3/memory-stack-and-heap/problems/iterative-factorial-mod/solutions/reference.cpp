#include <bits/stdc++.h>
using namespace std;

// Precompute every factorial once, in a loop: O(maxN + t). No recursion, so no deep stack.
// fact[i - 1] < 10^9 + 7 and i <= 10^6, so the product is below 10^16: it needs long long.
const long long MOD = 1000000007LL;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<int> ns(t);
    int top = 0;
    for (int k = 0; k < t; k++) {
        cin >> ns[k];
        top = max(top, ns[k]);
    }
    vector<long long> fact(top + 1, 1);
    for (int i = 1; i <= top; i++) {
        fact[i] = fact[i - 1] * i % MOD;          // viz: grow
    }
    string out;
    for (int n : ns) {
        out += to_string(fact[n]) + "\n";         // viz: answer
    }
    cout << out;
    return 0;
}
