#include <bits/stdc++.h>
using namespace std;

// Bug: copies the "list each different quadruple once" pattern and skips equal weights at every
// level. It counts different sets of 4 VALUES, but the question asks for sets of 4 packets, and
// 2 packets with the same weight are different packets.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> w(n);
    for (auto &v : w) cin >> v;
    sort(w.begin(), w.end());
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (i > 0 && w[i] == w[i - 1]) continue;
        for (int j = i + 1; j < n; j++) {
            if (j > i + 1 && w[j] == w[j - 1]) continue;
            long long need = t - w[i] - w[j];
            int l = j + 1, r = n - 1;
            while (l < r) {
                long long s = w[l] + w[r];
                if (s < need) l++;
                else if (s > need) r--;
                else {
                    total++;
                    l++;
                    r--;
                    while (l < r && w[l] == w[l - 1]) l++;
                    while (l < r && w[r] == w[r + 1]) r--;
                }
            }
        }
    }
    cout << total << "\n";
    return 0;
}
