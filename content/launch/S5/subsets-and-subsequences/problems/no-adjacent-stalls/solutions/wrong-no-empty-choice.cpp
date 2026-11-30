#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> a, suffixSum;

// Wrong: "a show needs at least one stall", so a leaf counts only if something was picked.
// But when S = 0 the empty choice also reaches the target (0 >= 0), and the rules count it.
long long countWays(int i, long long need, int picked) {
    if (need > suffixSum[i]) return 0;
    if (i >= n) return (need <= 0 && picked > 0) ? 1 : 0;
    return countWays(i + 1, need, picked) + countWays(i + 2, need - a[i], picked + 1);
}

int main() {
    long long s;
    cin >> n >> s;
    a.resize(n);
    for (auto& x : a) cin >> x;
    suffixSum.assign(n + 2, 0);
    for (int i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + a[i];
    cout << countWays(0, s, 0) << '\n';
    return 0;
}
