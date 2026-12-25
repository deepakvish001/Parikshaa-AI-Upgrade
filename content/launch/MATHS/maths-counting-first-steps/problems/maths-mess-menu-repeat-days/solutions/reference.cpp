#include <bits/stdc++.h>
using namespace std;

// n days, k dishes. Return the plans with a neighbouring repeat, modulo 1000000007.
long long countRepeatPlans(int n, int k) {
    const long long mod = 1000000007LL;
    long long every = 1, none = 1;
    for (int day = 1; day <= n; day++) {
        every = every * k % mod;
        none = none * (day == 1 ? k : k - 1) % mod;  // viz: day
    }
    return (every - none + mod) % mod;
}

int main() {
    int n, k;
    cin >> n >> k;
    cout << countRepeatPlans(n, k) << '\n';
    return 0;
}
