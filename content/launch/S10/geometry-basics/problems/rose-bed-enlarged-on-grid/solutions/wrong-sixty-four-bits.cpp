#include <bits/stdc++.h>
using namespace std;

// Corner i is at (x[i], y[i]). Return the smallest k.
long long smallestScale(long long m, const vector<long long>& x, const vector<long long>& y) {
    int n = x.size();
    long long twice = 0, border = 0;
    for (int i = 0; i < n; i++) {
        int j = (i + n - 1) % n;
        twice += x[j] * y[i] - y[j] * x[i];
        border += std::gcd(x[i] - x[j], y[i] - y[j]);
    }
    twice = llabs(twice);
    long long low = 1, high = 3000000000LL;
    while (low < high) {
        long long mid = (low + high) / 2;
        long long roses = (long long)((unsigned long long)twice * mid * mid - (unsigned long long)border * mid) / 2 + 1;
        if (roses >= m) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long m;
    cin >> n >> m;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << smallestScale(m, x, y) << '\n';
    return 0;
}
