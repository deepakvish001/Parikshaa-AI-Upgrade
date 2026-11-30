#include <bits/stdc++.h>
using namespace std;

int n, half;
vector<long long> r, suffixSum;
long long bestDiff = -1;  // -1: no split seen yet
long long bestWays = 0;

void record(long long diff) {
    if (bestDiff < 0 || diff < bestDiff) {
        bestDiff = diff;
        bestWays = 1;
    } else if (diff == bestDiff) {
        bestWays++;
    }
}

// Players 0..i-1 are placed. sizeA/sumA and sizeB/sumB describe the two teams so far.
void go(int i, int sizeA, long long sumA, int sizeB, long long sumB) {
    // Pruning: a full team takes nobody else, so every player left goes to the other team.
    if (sizeA == half) {
        long long diff = llabs(sumA - (sumB + suffixSum[i]));
        record(diff);  // viz: full
        return;
    }
    if (sizeB == half) {
        long long diff = llabs(sumA + suffixSum[i] - sumB);
        record(diff);  // viz: full
        return;
    }
    go(i + 1, sizeA + 1, sumA + r[i], sizeB, sumB);  // player i joins team A
    go(i + 1, sizeA, sumA, sizeB + 1, sumB + r[i]);  // player i joins team B
}

pair<long long, long long> splitTeams(const vector<long long>& ratings) {
    r = ratings;
    n = r.size();
    half = n / 2;
    suffixSum.assign(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + r[i];
    bestDiff = -1;
    bestWays = 0;
    // The first player (index 0) is always in team A, so each split is counted once, not twice.
    go(1, 1, r[0], 0, 0);
    return {bestDiff, bestWays};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int cnt;
    cin >> cnt;
    vector<long long> ratings(cnt);
    for (auto& x : ratings) cin >> x;
    auto res = splitTeams(ratings);
    cout << res.first << ' ' << res.second << '\n';
    return 0;
}
