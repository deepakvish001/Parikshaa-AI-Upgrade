#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // a[i] = the ward of trip i + 1, in 1..n. A cell can grow to n + n * n, about 10^10:
    // it needs long long.
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Pass 1: ward v lives in cell v - 1. a[i] may already have some n added, so read its
    // ward with (a[i] - 1) % n.
    for (int i = 0; i < n; i++) {
        long long j = (a[i] - 1) % n;
        a[j] += n;   // viz: mark
    }
    // Pass 2: cell v holds its original value (1..n) plus n per trip to ward v + 1.
    string out;
    for (int v = 0; v < n; v++) {
        long long cnt = (a[v] - 1) / n;
        if (v) out += ' ';
        out += to_string(cnt);   // viz: count
    }
    out += '\n';
    cout << out;
    return 0;
}
