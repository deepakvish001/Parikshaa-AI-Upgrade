#include <bits/stdc++.h>
using namespace std;

// a[i] is the note of customer i. Return the number of good shifts.
long long goodShifts(const vector<int>& a) {
    int n = a.size(), size = 1;
    while (size < n) size *= 2;
    const int FAR = 1000000000;
    vector<int> top(2 * size, -FAR), low(2 * size, FAR), worst(2 * size, FAR);
    vector<int> A(n + 1, 0), B(n + 1, 0);
    for (int i = 0; i < n; i++) {
        A[i + 1] = A[i] + (a[i] == 50 ? 1 : -1);
        B[i + 1] = B[i] + (a[i] == 200 ? 1 : a[i] == 100 ? -1 : 0);
        top[size + i] = B[i + 1];
        low[size + i] = A[i + 1];
        worst[size + i] = A[i + 1] - 2 * B[i + 1];
    }
    for (int p = size - 1; p > 0; p--) {
        top[p] = max(top[2 * p], top[2 * p + 1]);
        low[p] = min(low[2 * p], low[2 * p + 1]);
        worst[p] = min({worst[2 * p], worst[2 * p + 1], low[2 * p + 1] - 2 * top[2 * p]});
    }
    long long good = 0;
    for (int l = 0; l < n; l++) {
        int need = A[l] - 2 * B[l], high = B[l], p = size + l, end = n;
        auto fits = [&](int q) { return worst[q] >= need && low[q] - 2 * high >= need; };
        while (true) {
            while (!(p & 1)) p >>= 1;
            if (fits(p)) {
                high = max(high, top[p]);
                p++;
                if (!(p & (p - 1))) break;
                continue;
            }
            while (p < size) {
                p *= 2;
                if (fits(p)) {
                    high = max(high, top[p]);
                    p++;
                }
            }
            end = min(n, p - size);
            break;
        }
        good += end - l;  // viz: start
    }
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << goodShifts(a) << '\n';
    return 0;
}
