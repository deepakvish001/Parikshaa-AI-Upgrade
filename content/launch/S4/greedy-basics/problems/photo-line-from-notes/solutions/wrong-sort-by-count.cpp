#include <bits/stdc++.h>
using namespace std;

// Bug (a tempting wrong greedy): "fewer people in front means nearer the front", so it sorts
// by the count, then by height, and prints that order. A short person with count 1 can stand
// in front of a tall person with count 0 (line 1610, 1380, 1700: the counts are 0, 1, 0).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n), k(n);
    for (int p = 0; p < n; p++) cin >> h[p] >> k[p];
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (k[a] != k[b]) return k[a] < k[b];
        return h[a] < h[b];
    });
    for (int j = 0; j < n; j++) cout << (j ? " " : "") << order[j] + 1;
    cout << "\n";
    return 0;
}
