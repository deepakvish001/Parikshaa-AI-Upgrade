#include <bits/stdc++.h>
using namespace std;

// Bug: the shrink loop checks the colour at the left end, cnt[c[l]] > k, instead of the colour that
// just came in. When the bangle at the left has another colour the loop never starts, and a window
// with k + 1 bangles of the new colour is counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> c(n);
    for (auto &x : c) cin >> x;
    unordered_map<int, int> cnt;
    int l = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        cnt[c[r]]++;
        while (cnt[c[l]] > k) {
            cnt[c[l]]--;
            l++;
        }
        total += r - l + 1;
    }
    cout << total << '\n';
    return 0;
}
