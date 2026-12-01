#include <bits/stdc++.h>
using namespace std;

// Bug: one window for "exactly k". It shrinks while there are more than k visitors and, when the
// window has exactly k, adds right - left + 1 as if every block ending at right and starting at
// left..right had exactly k visitors. The short blocks near right have fewer, so it counts too many.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    unordered_map<int, int> cnt;
    long long ans = 0;
    int left = 0;
    for (int right = 0; right < n; right++) {
        cnt[a[right]]++;
        while ((int)cnt.size() > k) {
            if (--cnt[a[left]] == 0) cnt.erase(a[left]);
            left++;
        }
        if ((int)cnt.size() == k) ans += right - left + 1;
    }
    cout << ans << '\n';
    return 0;
}
