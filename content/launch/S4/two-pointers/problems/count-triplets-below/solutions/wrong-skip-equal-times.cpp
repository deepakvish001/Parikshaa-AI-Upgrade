#include <bits/stdc++.h>
using namespace std;

// Bug: copies the "skip duplicates" habit from 3-sum problems. It skips a first question whose
// time equals the one before, so 2 different questions with the same time are treated as one
// and many tests are never counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> t(n);
    for (auto &v : t) cin >> v;
    sort(t.begin(), t.end());
    long long count = 0;
    for (int i = 0; i + 2 < n; i++) {
        if (i > 0 && t[i] == t[i - 1]) continue;
        long long need = x - t[i];
        int l = i + 1, r = n - 1;
        while (l < r) {
            if (t[l] + t[r] < need) {
                count += r - l;
                l++;
            } else {
                r--;
            }
        }
    }
    cout << count << "\n";
    return 0;
}
