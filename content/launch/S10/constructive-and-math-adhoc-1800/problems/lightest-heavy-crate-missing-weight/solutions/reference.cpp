#include <bits/stdc++.h>
using namespace std;

// Fill w with the n weights and return the heaviest, or return -1.
long long packCrates(int n, long long k, long long total, vector<long long>& w) {
    long long rest = total - k * (k - 1) / 2, spare = n - k;
    if (rest < 0 || (spare == 0 && rest > 0)) return -1;
    long long heavy = 0, low = 0, top = k - 1, cap = k - 1;
    if (k > 0 && rest <= spare * (k - 1)) {
        heavy = 0;
    } else if (k == 0) {
        if (rest < n) return -1;
        heavy = spare, low = 1, top = (rest + n - 1) / n, cap = 0;
    } else {
        heavy = min(spare, rest / (k + 1));
        if (heavy == 0) return -1;
        low = k + 1;
        long long over = rest - spare * (k - 1);
        top = max(k + 1, k - 1 + (over + heavy - 1) / heavy);
    }
    long long left = rest - heavy * low;
    for (long long i = 0; i < k; i++) w.push_back(i);
    for (long long i = 0; i < spare; i++) {
        long long base = i < heavy ? low : 0, roof = i < heavy ? top : cap;
        long long add = min(left, roof - base);
        left -= add;
        w.push_back(base + add);  // viz: fill
    }
    return top;
}

int main() {
    int n;
    long long k, total;
    cin >> n >> k >> total;
    vector<long long> w;
    long long top = packCrates(n, k, total, w);
    cout << top << '\n';
    if (top != -1) {
        for (long long x : w) cout << x << ' ';
        cout << '\n';
    }
    return 0;
}
