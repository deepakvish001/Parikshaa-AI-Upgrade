#include <bits/stdc++.h>
using namespace std;

struct Plot { long long q, below, value; };
// a[i], b[i]: the sides of plot i + 1. Return {count, plot, c}.
array<long long, 3> winningCuts(int n, long long k, const vector<long long>& a, const vector<long long>& b) {
    vector<Plot> plots(n);
    long long total = 0;
    long long steps[100];
    for (int i = 0; i < n; i++) {
        long long x = a[i], y = b[i];
        if (x < y) swap(x, y);
        int len = 0;
        while (y) {
            steps[len++] = x / y;
            long long r = x % y;
            x = y;
            y = r;
        }
        long long value = 0, below = 0;
        for (int j = len - 1; j >= 0; j--) {
            below = value;
            long long m = steps[j] % (k + 1);
            if (m == 0) value = below;
            else value = m <= below ? m - 1 : m;  // viz: fold
        }
        plots[i] = {steps[0], below, value};
        total ^= value;
    }
    long long cnt = 0, first = 0, cut = 0;
    for (int i = 0; i < n; i++) {
        long long q = plots[i].q, below = plots[i].below, value = plots[i].value;
        long long target = total ^ value;
        if (target == value || target > k) continue;
        long long m = target == below ? 0 : (target < below ? target + 1 : target);
        long long c = ((q % (k + 1)) - m + (k + 1)) % (k + 1);
        if (c <= q) {
            cnt++;
            if (!first) {
                first = i + 1;
                cut = c;
            }
        }
    }
    return {cnt, first, cut};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    auto answer = winningCuts(n, k, a, b);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
