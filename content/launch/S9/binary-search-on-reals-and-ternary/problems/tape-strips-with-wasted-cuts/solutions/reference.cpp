#include <bits/stdc++.h>
using namespace std;

// Return the largest length L, or 0.
double longestStrip(const vector<int>& rolls, long long k, int w) {
    double low = 0, high = 0;
    for (int a : rolls) {
        high = max(high, (double)a);  // viz: roll
    }
    for (int it = 0; it < 100; it++) {
        double mid = (low + high) / 2;
        long long strips = 0;
        for (int a : rolls) {
            strips += (long long)((a + (double)w) / (mid + w));
            if (strips >= k) break;
        }
        if (strips >= k) low = mid;
        else high = mid;
    }
    return low;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    long long k;
    cin >> n >> k >> w;
    vector<int> rolls(n);
    for (int& a : rolls) cin >> a;
    printf("%.9f\n", longestStrip(rolls, k, w));
    return 0;
}
