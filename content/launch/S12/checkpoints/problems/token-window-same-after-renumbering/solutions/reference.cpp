#include <bits/stdc++.h>
using namespace std;

// Return the m-th lucky token for k, or -1.
long long mthToken(long long k, long long m) {
    if (k % 9) return -1;
    int add[17], need = 0;
    for (int i = 0; i < 17; i++) {
        add[i] = k % 10;
        k /= 10;
        need += add[i];
    }
    need /= 9;
    const long long CAP = 2000000000000LL;
    long long ways[18][2][19] = {};
    ways[0][0][0] = 1;
    for (int i = 0; i < 17; i++)
        for (int inward = 0; inward < 2; inward++) {
            int high = add[i] + inward;
            for (int out = 0; out < 2; out++) {
                int choices = out ? high : 10 - high;
                for (int c = 0; c + out < 19; c++)
                    ways[i + 1][out][c + out] = min(CAP, ways[i + 1][out][c + out] + ways[i][inward][c] * choices);
            }
        }
    int want[2] = {need, -1};
    long long x = 0;
    for (int i = 16; i >= 0; i--) {
        int below[2], d;
        for (d = 0; d < 10; d++) {
            long long found = 0;
            for (int inward = 0; inward < 2; inward++) {
                int out = d + add[i] + inward >= 10;
                below[inward] = want[out] >= out ? want[out] - out : -1;
                if (below[inward] >= 0) found += ways[i][inward][below[inward]];
            }
            if (m <= found) break;
            m -= found;
        }
        x = x * 10 + d;
        want[0] = below[0];
        want[1] = below[1];
    }
    return x;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long k, m;
        cin >> k >> m;
        long long x = mthToken(k, m);
        cout << x << '\n';  // viz: ask
    }
    return 0;
}
