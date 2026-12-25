#include <bits/stdc++.h>
using namespace std;

static int common(int x, int y) {
    while (y) { int t = x % y; x = y; y = t; }
    return x;
}

long long countRuns(const vector<int>& a) {
    long long total = 0;
    int g[64], first[64], size = 0;
    int n = a.size();
    for (int r = 0; r < n; r++) {
        int m = 0;
        for (int i = 0; i < size; i++) {
            int h = common(g[i], a[r]);
            if (m == 0 || g[m - 1] != h) {
                g[m] = h;
                first[m] = first[i];
                m++;
            } else {
                first[m - 1] = first[i];
            }
        }
        if (m == 0 || g[m - 1] != a[r]) {
            g[m] = a[r];
            first[m] = r;
            m++;
        }
        size = m;
        for (int i = 0; i < size; i++) {
            int end = i + 1 < size ? first[i + 1] - 1 : r;
            long long start = (long long)r - g[i] + 1;
            if (first[i] <= start && start <= end) total++;  // viz: check
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << countRuns(a) << '\n';
    return 0;
}
