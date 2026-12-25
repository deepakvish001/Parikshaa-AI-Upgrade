#include <bits/stdc++.h>
using namespace std;

// Fill sacks with the k weights and return g, or return -1.
long long splitLoad(long long w, int k, long long lo, long long hi, vector<long long>& sacks) {
    long long best = 0;
    for (long long d = 1; d * d <= w; d++) {
        if (w % d != 0) continue;
        for (long long g : {d, w / d}) {
            long long low = (lo + g - 1) / g;
            if (g > best && low <= hi / g && k * low <= w / g && w / g <= k * (hi / g))
                best = g;  // viz: better
        }
    }
    if (best == 0) return -1;
    long long share = w / best / k, extra = w / best % k;
    for (int i = 0; i < k; i++) sacks.push_back(best * (share + (i < extra ? 1 : 0)));
    return best;
}

int main() {
    long long w, lo, hi;
    int k;
    cin >> w >> k >> lo >> hi;
    vector<long long> sacks;
    long long g = splitLoad(w, k, lo, hi, sacks);
    cout << g << '\n';
    if (g != -1) {
        for (long long x : sacks) cout << x << ' ';
        cout << '\n';
    }
    return 0;
}
