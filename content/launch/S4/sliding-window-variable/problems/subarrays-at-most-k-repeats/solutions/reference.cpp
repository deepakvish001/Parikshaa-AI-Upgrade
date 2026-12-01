#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> c(n);
    for (auto &x : c) cin >> x;
    unordered_map<int, int> cnt;   // colour -> how many bangles of it are in the window c[l..r]
    cnt.reserve(2 * n);
    int l = 0;
    long long total = 0;   // neat blocks counted so far, up to about 2 * 10^10
    for (int r = 0; r < n; r++) {
        int x = c[r];
        cnt[x]++;
        while (cnt[x] > k) {   // only the new colour can be over k: drop bangles from the left
            cnt[c[l]]--;
            l++;   // viz: shrink
        }
        total += r - l + 1;   // viz: count
    }
    cout << total << '\n';
    return 0;
}
