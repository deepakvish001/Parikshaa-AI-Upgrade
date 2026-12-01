#include <bits/stdc++.h>
using namespace std;

// Exact paise in long long, but every question walks the entries again: a sum adds l..r and a
// count rebuilds the balance from entry 1. Up to 10^5 * 10^5 = 10^10 steps.
long long toPaise(const string& t) {
    size_t i = 0;
    bool neg = false;
    if (t[i] == '-') { neg = true; i++; }
    long long v = 0;
    int digits = 0;
    while (i < t.size() && t[i] != '.') v = v * 10 + (t[i++] - '0');
    if (i < t.size()) i++;
    while (i < t.size()) { v = v * 10 + (t[i++] - '0'); digits++; }
    while (digits < 2) { v *= 10; digits++; }
    return neg ? -v : v;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> amt(n + 1);
    string t;
    for (int i = 1; i <= n; i++) {
        cin >> t;
        amt[i] = toPaise(t);
    }
    string out;
    for (int k = 0; k < q; k++) {
        int type;
        cin >> type;
        if (type == 1) {
            int l, r;
            cin >> l >> r;
            long long p = 0;
            for (int i = l; i <= r; i++) p += amt[i];
            long long a = llabs(p);
            out += (p < 0 ? "-" : "") + to_string(a / 100) + "." + char('0' + a % 100 / 10) + char('0' + a % 10);
        } else {
            cin >> t;
            long long x = toPaise(t), bal = 0;
            int cnt = 0;
            for (int i = 1; i <= n; i++) {
                bal += amt[i];
                if (bal == x) cnt++;
            }
            out += to_string(cnt);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
