#include <bits/stdc++.h>
using namespace std;

// a[i] students stand at counter i, at most c[i] fit. Return the smallest sum of turn numbers or -1.
long long totalTurns(int n, long long k, const vector<long long>& a, const vector<long long>& c) {
    long long room = 0, high = 0, low = 0;
    for (int i = 0; i < n; i++) {
        room += c[i] - a[i];
        high = max(high, c[i]);
    }
    if (room < k) return -1;
    while (low < high) {
        long long mid = (low + high + 1) / 2, need = 0;
        for (int i = 0; i < n; i++) need += min(c[i], max(a[i], mid)) - a[i];
        if (need <= k)  // viz: level
            low = mid;
        else
            high = mid - 1;
    }
    int total = 0;
    long long used = 0;
    for (int i = 0; i < n; i++) {
        long long top = min(c[i], max(a[i], low));
        used += top - a[i];
        total += top * (top + 1) / 2 - a[i] * (a[i] + 1) / 2;
    }
    return total + (k - used) * (low + 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n), c(n);
    for (auto& x : a) cin >> x;
    for (auto& x : c) cin >> x;
    cout << totalTurns(n, k, a, c) << '\n';
    return 0;
}
