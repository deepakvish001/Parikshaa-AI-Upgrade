#include <bits/stdc++.h>
using namespace std;

// Wrong: stores the total before adding today's amount, so r[i] = a[0] + ... + a[i - 1].
// Day 1 prints 0 and every answer is one day behind.
vector<long long> runningTotals(const vector<int>& a) {
    int n = a.size();
    vector<long long> r(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        r[i] = total;
        total += a[i];
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<long long> r = runningTotals(a);
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << r[i];
    }
    cout << '\n';
    return 0;
}
