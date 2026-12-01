#include <bits/stdc++.h>
using namespace std;

vector<long long> h, w;

// Best banner that covers both shop mid and shop mid + 1, inside lo..hi.
long long crossBest(int lo, int mid, int hi) {
    int i = mid, j = mid + 1;
    long long low = min(h[i], h[j]);
    long long width = w[i] + w[j];
    long long best = low * width;
    while (i > lo || j < hi) {
        // Grow towards the taller next shop: the height drops as little as possible.
        if (j < hi && (i == lo || h[j + 1] >= h[i - 1])) {
            j++;
            low = min(low, h[j]);
            width += w[j];
        } else {
            i--;
            low = min(low, h[i]);
            width += w[i];
        }
        best = max(best, low * width);
    }
    return best;
}

long long bestArea(int lo, int hi) {
    if (lo == hi) {
        long long res = h[lo] * w[lo];  // viz: base
        return res;
    }
    int mid = (lo + hi) / 2;
    long long leftBest = bestArea(lo, mid);
    long long rightBest = bestArea(mid + 1, hi);
    long long cross = crossBest(lo, mid, hi);
    long long res = max({leftBest, rightBest, cross});  // viz: combine
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    w.resize(n);
    h.resize(n);
    for (auto& v : w) cin >> v;
    for (auto& v : h) cin >> v;
    cout << bestArea(0, n - 1) << '\n';
    return 0;
}
