#include <bits/stdc++.h>
using namespace std;

// Mistake (too slow): tries every page limit x = max(p), max(p) + 1, ... until one works.
// The check and the split are right, but the answer can be about 10^8 above max(p),
// and every try costs a pass over the chapters.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> p(n);
    long long x = 0;
    for (auto& v : p) {
        cin >> v;
        x = max(x, v);
    }
    while (true) {
        int blocks = 1;
        long long cur = 0;
        for (long long v : p) {
            if (cur + v > x) {
                blocks++;
                cur = v;
                if (blocks > k) break;
            } else {
                cur += v;
            }
        }
        if (blocks <= k) break;
        x++;
    }
    string out = to_string(x) + "\n";
    int pos = 0;
    for (int j = 0; j < k; j++) {
        int start = pos;
        long long cur = 0;
        while (pos < n && cur + p[pos] <= x && n - (pos + 1) >= k - 1 - j) {
            cur += p[pos];
            pos++;
        }
        if (j) out += ' ';
        out += to_string(start + 1);
    }
    out += '\n';
    cout << out;
    return 0;
}
