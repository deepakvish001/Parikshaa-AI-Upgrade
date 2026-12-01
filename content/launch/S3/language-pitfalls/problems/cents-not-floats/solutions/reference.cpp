#include <bits/stdc++.h>
using namespace std;

// Money is kept in paise, as long long: every amount and balance is an exact integer. A balance
// reaches 10^17 paise, far past an int, and a double cannot tell 2 paise apart up there.
long long toPaise(const string& t) {
    size_t i = 0;
    bool neg = false;
    if (t[i] == '-') { neg = true; i++; }        // the sign first: "-0.50" has a whole part of 0
    long long v = 0;
    while (i < t.size() && t[i] != '.') v = v * 10 + (t[i++] - '0');
    int digits = 0;
    if (i < t.size()) i++;                          // skip the '.'
    while (i < t.size()) { v = v * 10 + (t[i++] - '0'); digits++; }
    while (digits < 2) { v *= 10; digits++; }       // "12.5" is 1250 paise, "12" is 1200
    return neg ? -v : v;
}

string show(long long p) {
    string s = p < 0 ? "-" : "";
    long long a = p < 0 ? -p : p;                   // |p| <= 10^17, so -p is safe
    s += to_string(a / 100);
    s += '.';
    s += char('0' + a % 100 / 10);
    s += char('0' + a % 10);
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> pre(n + 1, 0);
    string t;
    for (int i = 1; i <= n; i++) {
        cin >> t;
        long long amt = toPaise(t);
        pre[i] = pre[i - 1] + amt;                                             // viz: entry
    }
    // The balances after entries 1..n, sorted: equal balances sit together, so a count is
    // upper_bound - lower_bound. Integers compare exactly.
    vector<long long> sortedBal(pre.begin() + 1, pre.end());
    sort(sortedBal.begin(), sortedBal.end());
    string out;
    for (int k = 0; k < q; k++) {
        int type;
        cin >> type;
        if (type == 1) {
            int l, r;
            cin >> l >> r;
            string ans = show(pre[r] - pre[l - 1]);                            // viz: sum
            out += ans;
        } else {
            cin >> t;
            long long x = toPaise(t);
            auto range = equal_range(sortedBal.begin(), sortedBal.end(), x);
            long long ans = range.second - range.first;                       // viz: count
            out += to_string(ans);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
