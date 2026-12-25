#include <bits/stdc++.h>
using namespace std;

// a[i] is the number of boxes sold on day i + 1. Return the number of trusted stretches.
long long trustedStretches(int n, long long k, const vector<int>& a) {
    long long total = 0;
    int s = 0;
    int left = 0, x = 0;
    for (int right = 0; right < n; right++) {
        s += a[right];  // viz: grow
        x ^= a[right];
        while (s - x > k) {
            s -= a[left];  // viz: shrink
            x ^= a[left];
            left++;
        }
        total += right - left + 1;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << trustedStretches(n, k, a) << '\n';
    return 0;
}
