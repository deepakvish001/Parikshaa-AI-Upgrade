#include <bits/stdc++.h>
using namespace std;

// Blocks with at most lim different ids, counted by the entry where the block ends.
long long atMost(const vector<int>& a, int lim) {
    unordered_map<int, int> cnt;   // id -> count in the window a[left..right]; an id at 0 is erased
    cnt.reserve(a.size() * 2 + 1);
    long long total = 0;
    int left = 0;
    for (int right = 0; right < (int)a.size(); right++) {
        cnt[a[right]]++;
        while ((int)cnt.size() > lim) {
            if (--cnt[a[left]] == 0) cnt.erase(a[left]);
            left++;
        }
        total += right - left + 1;   // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long ans = atMost(a, k) - atMost(a, k - 1);
    cout << ans << '\n';
    return 0;
}
