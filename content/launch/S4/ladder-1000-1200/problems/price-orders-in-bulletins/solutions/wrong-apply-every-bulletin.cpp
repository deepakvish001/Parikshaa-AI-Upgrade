#include <bits/stdc++.h>
using namespace std;

// Mistake: correct, but carries out every bulletin by hand: for each of its orders, it walks over
// every stall of the order's range. Up to k * m * n steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    vector<int> ol(m + 1), orr(m + 1);
    vector<long long> od(m + 1);
    for (int j = 1; j <= m; j++) cin >> ol[j] >> orr[j] >> od[j];
    for (int b = 0; b < k; b++) {
        int x, y;
        cin >> x >> y;
        for (int j = x; j <= y; j++)
            for (int i = ol[j]; i <= orr[j]; i++) a[i] += od[j];
    }
    for (int i = 1; i <= n; i++) cout << a[i] << (i == n ? '\n' : ' ');
    return 0;
}
