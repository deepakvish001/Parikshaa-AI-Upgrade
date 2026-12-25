#include <bits/stdc++.h>
using namespace std;

int winningCuts(int n, int k, const vector<int>& a) {
    int shortReels = 0;
    for (int x : a)
        if (x <= k) shortReels++;
    if (shortReels > 0) return shortReels;
    long long size = (long long)k + 1, total = 0;
    for (int x : a) total ^= x % size;
    int good = 0;
    if (total != 0) {
        for (int i = 0; i < n; i++) {
            long long value = a[i] % size;
            long long target = value ^ total;
            for (long long d = 1; d <= k && a[i] - d > k; d++) {
                if ((a[i] - d) % size == target) good++;
            }
        }
    }
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << winningCuts(n, k, a) << '\n';
    return 0;
}
