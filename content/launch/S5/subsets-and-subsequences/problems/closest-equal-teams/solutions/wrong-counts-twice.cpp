#include <bits/stdc++.h>
using namespace std;

int n, half;
vector<long long> r, suffixSum;
long long bestDiff = -1, bestWays = 0;

void record(long long diff) {
    if (bestDiff < 0 || diff < bestDiff) {
        bestDiff = diff;
        bestWays = 1;
    } else if (diff == bestDiff) {
        bestWays++;
    }
}

void go(int i, int sizeA, long long sumA, int sizeB, long long sumB) {
    if (sizeA == half) { record(llabs(sumA - (sumB + suffixSum[i]))); return; }
    if (sizeB == half) { record(llabs(sumA + suffixSum[i] - sumB)); return; }
    go(i + 1, sizeA + 1, sumA + r[i], sizeB, sumB);
    go(i + 1, sizeA, sumA, sizeB + 1, sumB + r[i]);
}

// Wrong: starts with nobody placed, so the first player can go to either team. Every split then
// appears twice (A and B swapped), and the number of ways is doubled.
int main() {
    cin >> n;
    r.resize(n);
    for (auto& x : r) cin >> x;
    half = n / 2;
    suffixSum.assign(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + r[i];
    go(0, 0, 0, 0, 0);
    cout << bestDiff << ' ' << bestWays << '\n';
    return 0;
}
