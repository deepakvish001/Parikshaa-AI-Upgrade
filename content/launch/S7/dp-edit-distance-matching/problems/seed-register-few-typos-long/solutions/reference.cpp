#include <bits/stdc++.h>
using namespace std;

int fixesWithin(const string& a, const string& b, int k) {
    int n = a.size(), m = b.size(), reach = 0;
    if (abs(n - m) > k) return -1;
    int off = k + 1;
    vector<int> far(2 * k + 3, -1000000000), fresh;
    for (int e = 0; e <= k; e++) {
        fresh = far;
        for (int d = -e; d <= e; d++) {
            int x = d + off;
            int i = e == 0 ? 0 : max({far[x] + 1, far[x - 1] + 1, far[x + 1]});
            i = min({i, n, m + d});
            if (i < 0 || i - d < 0) continue;
            while (i < n && i - d < m && a[i] == b[i - d]) i++;
            fresh[x] = i;
        }
        far = fresh;
        reach = *max_element(far.begin(), far.end());  // viz: round
        if (far[n - m + off] >= n) return e;
    }
    (void)reach;
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string a, b;
    int k;
    cin >> a >> b >> k;
    cout << fixesWithin(a, b, k) << '\n';
    return 0;
}
