#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> a, suffixSum;

// Stalls 0..i-1 are decided; need = how much footfall is still missing to reach S.
long long countWays(int i, long long need) {
    // Pruning: even taking every stall from i on (neighbours too) cannot reach S.
    if (need > suffixSum[i]) {
        return 0;  // viz: prune
    }
    // Base case: no stall is left (i is n, or n + 1 after picking the last stall).
    if (i >= n) {
        long long ok = need <= 0 ? 1 : 0;
        return ok;  // viz: leaf
    }
    long long skip = countWays(i + 1, need);         // stall i gets no show
    long long pick = countWays(i + 2, need - a[i]);  // stall i gets a show, so stall i + 1 cannot
    long long total = skip + pick;  // viz: combine
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long s;
    cin >> n >> s;
    a.resize(n);
    for (auto& x : a) cin >> x;
    // suffixSum[i] = a[i] + ... + a[n - 1]; two extra zeros because a pick at n - 1 jumps to n + 1.
    suffixSum.assign(n + 2, 0);
    for (int i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + a[i];
    cout << countWays(0, s) << '\n';
    return 0;
}
