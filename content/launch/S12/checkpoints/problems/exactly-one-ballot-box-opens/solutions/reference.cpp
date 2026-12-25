#include <bits/stdc++.h>
using namespace std;

// key[0..n-1]. Return the number of blocks that open exactly one of the boxes a and b.
long long oneBoxBlocks(int n, int a, int b, const vector<int>& key) {
    int basis[30] = {0}, seen[30] = {0};
    int cancel = 0;
    long long total = 0;
    for (int r = 1; r <= n; r++) {
        int x = key[r - 1], where = r;
        while (x) {
            int h = 31 - __builtin_clz(x);
            if (!basis[h]) {
                basis[h] = x, seen[h] = where;
                break;
            }
            if (seen[h] < where) {
                swap(basis[h], x);
                swap(seen[h], where);
            }
            x ^= basis[h];
        }
        if (!x) cancel = max(cancel, where);
        int ends[2], codes[2] = {a, b};
        for (int k = 0; k < 2; k++) {
            int code = codes[k];
            int left = code ? r : cancel;
            while (code) {
                int h = 31 - __builtin_clz(code);
                if (!basis[h]) {
                    left = 0;
                    break;
                }
                code ^= basis[h];
                left = min(left, seen[h]);
            }
            ends[k] = left;
        }
        total += abs(ends[0] - ends[1]);  // viz: clerk
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b;
    cin >> n >> a >> b;
    vector<int> key(n);
    for (int& x : key) cin >> x;
    cout << oneBoxBlocks(n, a, b, key) << '\n';
    return 0;
}
