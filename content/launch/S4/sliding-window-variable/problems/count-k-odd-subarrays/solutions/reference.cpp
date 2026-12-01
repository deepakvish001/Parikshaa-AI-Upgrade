#include <bits/stdc++.h>
using namespace std;

// Stretches with at most lim odd house numbers, counted by the delivery where they end.
long long atMost(const vector<int>& a, int lim) {
    if (lim < 0) return 0;
    long long total = 0;
    int odd = 0, left = 0;   // odd house numbers in the window a[left..right]
    for (int right = 0; right < (int)a.size(); right++) {
        if (a[right] % 2 != 0) odd++;   // -3 % 2 is -1 in C++, so test != 0, not == 1
        while (odd > lim) {
            if (a[left] % 2 != 0) odd--;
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
