#include <bits/stdc++.h>
using namespace std;

// Fill x (0-based); return false when no values work.
bool ladlePlan(int n, const vector<long long>& a, const vector<long long>& b, vector<long long>& x) {
    vector<long long> c(n);
    long long last = 0;
    for (int i = 0; i < n; i++) {
        last = b[i] - a[i] - last;
        c[i] = last;  // viz: chain
    }
    long long t;
    if (n % 2 == 1) {
        if (c[n - 1] % 2 != 0) return false;
        t = c[n - 1] / 2;
    } else {
        if (c[n - 1] != 0) return false;
        vector<long long> marks(n);
        for (int i = 0; i < n; i++) marks[i] = i % 2 == 0 ? c[i] : -c[i];
        sort(marks.begin(), marks.end());
        t = marks[n / 2];
    }
    x.resize(n);
    for (int i = 0; i < n; i++) x[i] = i % 2 == 0 ? c[i] - t : c[i] + t;
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), b(n), x;
    for (auto& v : a) cin >> v;
    for (auto& v : b) cin >> v;
    if (!ladlePlan(n, a, b, x)) {
        cout << "NO\n";
        return 0;
    }
    cout << "YES\n";
    for (int i = 0; i < n; i++) cout << x[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
