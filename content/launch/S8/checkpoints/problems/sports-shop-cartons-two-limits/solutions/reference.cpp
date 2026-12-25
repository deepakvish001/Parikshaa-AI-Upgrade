#include <bits/stdc++.h>
using namespace std;

// Return the smallest carton strength that packs everything, or -1.
long long smallestStrength(int k, int c, const vector<int>& weight) {
    if ((long long)weight.size() > (long long)k * c) return -1;
    long long low = 0, high = 0;
    for (int x : weight) {
        low = max(low, (long long)x);
        high += x;
    }
    while (low < high) {
        long long mid = (low + high) / 2, load = 0;
        int used = 1, items = 0;
        for (int x : weight) {
            if (load + x > mid || items == c) { used++; load = 0; items = 0; }
            load += x;
            items++;
        }
        if (used <= k) high = mid;  // viz: test
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, c;
    cin >> n >> k >> c;
    vector<int> weight(n);
    for (int& x : weight) cin >> x;
    cout << smallestStrength(k, c, weight) << '\n';
    return 0;
}
