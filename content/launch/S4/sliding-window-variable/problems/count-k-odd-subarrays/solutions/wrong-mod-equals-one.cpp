#include <bits/stdc++.h>
using namespace std;

// Bug: tests "odd" with x % 2 == 1. In C++ the remainder takes the sign of x, so -3 % 2 is -1, and
// every odd house west of the chowk (a negative number) is counted as even.
long long atMost(const vector<int>& a, int lim) {
    if (lim < 0) return 0;
    long long total = 0;
    int odd = 0, left = 0;
    for (int right = 0; right < (int)a.size(); right++) {
        if (a[right] % 2 == 1) odd++;
        while (odd > lim) {
            if (a[left] % 2 == 1) odd--;
            left++;
        }
        total += right - left + 1;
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
    cout << atMost(a, k) - atMost(a, k - 1) << '\n';
    return 0;
}
