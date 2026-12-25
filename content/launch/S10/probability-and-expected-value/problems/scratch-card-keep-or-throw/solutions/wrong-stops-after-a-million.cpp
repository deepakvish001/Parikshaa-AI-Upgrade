#include <bits/stdc++.h>
using namespace std;

double bestPrize(vector<int> a, long long k) {
    int n = a.size();
    sort(a.begin(), a.end());
    vector<long long> suffix(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] + a[i];
    double value = (double)suffix[0] / n;
    long long left = min(k - 1, 1000000LL);
    int c = 0;
    while (left > 0) {
        while (c < n && a[c] <= value) c++;  // viz: pass
        if (c == n) break;
        double target = (double)suffix[c] / (n - c);
        long long steps = left;
        if (target > a[c] && c > 0) {
            double ratio = (target - a[c]) / (target - value);
            double need = ceil(log(ratio) / log1p(-(double)(n - c) / n));
            if (need < (double)left) steps = max(1LL, (long long)need);
        }
        value = target - (target - value) * pow((double)c / n, (double)steps);  // viz: jump
        left -= steps;
    }
    return value;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << fixed << setprecision(10) << bestPrize(a, k) << '\n';
    return 0;
}
