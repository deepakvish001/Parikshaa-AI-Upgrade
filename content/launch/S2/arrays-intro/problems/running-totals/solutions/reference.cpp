#include <bits/stdc++.h>
using namespace std;

// r[i] = a[0] + ... + a[i]. Keep one running total and add one day at a time.
// The total can pass 2^31 - 1, so it is a long long.
vector<long long> runningTotals(const vector<int>& a) {
    int n = a.size();
    vector<long long> r(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];
        r[i] = total;  // viz: add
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
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(r[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
