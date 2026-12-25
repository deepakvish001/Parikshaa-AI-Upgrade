#include <bits/stdc++.h>
using namespace std;

// a[i] is +w or -w. Return the largest sum that the moves can reach.
long long bestReading(int n, int k, int m, const vector<long long>& a) {
    int g = k, h = m;
    while (h) {
        int t = g % h;
        g = h;
        h = t;
    }
    long long total = 0, keep = 0, turn = 0;
    for (int r = 0; r < g; r++) {
        int negatives = 0;
        long long small = llabs(a[r]);
        for (int i = r; i < n; i += g) {
            total += llabs(a[i]);
            small = min(small, llabs(a[i]));
            if (a[i] < 0) negatives++;
        }
        if (negatives % 2 == 1) keep += 2 * small;  // viz: cls
        else turn += 2 * small;  // viz: even
    }
    int negatives = 0;
    long long small = llabs(a[0]);
    for (int i = 0; i < n; i++) {
        small = min(small, llabs(a[i]));
        if (a[i] < 0) negatives++;
    }
    if (g > 1 && negatives % 2 == 1) return total - 2 * small;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    cout << bestReading(n, k, m, a) << '\n';
    return 0;
}
