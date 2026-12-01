#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every draw it merges the two sold parts from the start, 1 stub at a time,
// until it reaches place k. That is O(k) per draw, about 4.8 * 10^9 steps for 24000 draws near k = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> A(n), B(m);
    for (auto &x : A) cin >> x;
    for (auto &x : B) cin >> x;
    string out;
    while (q--) {
        int a, b, k;
        cin >> a >> b >> k;
        int i = 0, j = 0;
        long long last = 0;
        for (int t = 0; t < k; t++) {
            if (j >= b || (i < a && A[i] <= B[j])) last = A[i++];
            else last = B[j++];
        }
        out += to_string(last);
        out += '\n';
    }
    cout << out;
    return 0;
}
