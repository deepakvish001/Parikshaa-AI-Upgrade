#include <bits/stdc++.h>
using namespace std;

// a[0..n-1] are the strengths. Return the number of pairs i < j with j - i = a[i] * a[j].
long long echoPairs(int n, const vector<int>& a) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        long long limit = std::min(std::min(x, 100LL), (long long)(n - 1) / x);
        for (long long v = 1; v <= limit; v++) {
            long long right = i + x * v, left = i - x * v;
            if (right < n && a[right] == v) total++;
            if (v < x && left >= 0 && a[left] == v) total++;
        }  // viz: look
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << echoPairs(n, a) << '\n';
    return 0;
}
