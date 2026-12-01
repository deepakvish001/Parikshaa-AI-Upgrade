#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n), k(n);
    for (int p = 0; p < n; p++) cin >> h[p] >> k[p];
    // tallest first; among equal heights, the smaller count first
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (h[a] != h[b]) return h[a] > h[b];
        return k[a] < k[b];
    });
    vector<int> line;   // ids (1-based), front to back
    for (int p : order) {
        // everyone already in the line is at least as tall as p, so p stands after exactly k[p] of them
        line.insert(line.begin() + k[p], p + 1);   // viz: place
    }
    string out;
    for (int j = 0; j < n; j++) {
        if (j) out += ' ';
        out += to_string(line[j]);
    }
    out += '\n';
    cout << out;
    return 0;
}
