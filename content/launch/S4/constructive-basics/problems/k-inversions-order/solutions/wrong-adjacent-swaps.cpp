#include <bits/stdc++.h>
using namespace std;

// Slow but correct: start from the sorted line 1..n and do k neighbour swaps one at a time.
// Each time, scan from the left for the first neighbours p[j] < p[j + 1] and swap them: that
// adds exactly 1 out-of-order pair. Such a pair exists until the line is fully reversed.
// At least k steps (each with a scan), and k can be about 5 * 10^9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int c = 0; c < t; c++) {
        long long n, k;
        cin >> n >> k;
        if (k > n * (n - 1) / 2) {
            out += "-1\n";
            continue;
        }
        vector<int> p(n);
        for (int i = 0; i < n; i++) p[i] = i + 1;
        for (long long step = 0; step < k; step++) {
            int j = 0;
            while (p[j] > p[j + 1]) j++;
            swap(p[j], p[j + 1]);
        }
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += to_string(p[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
