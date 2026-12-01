#include <bits/stdc++.h>
using namespace std;

// Turns the text into paise through a double: (long long)(stod(t) * 100). 0.29 * 100 is
// 28.999999999999996 in a double, and the cast cuts it down to 28. llround would give 29.
long long toPaise(const string& t) { return (long long)(stod(t) * 100); }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> pre(n + 1, 0);
    string t;
    for (int i = 1; i <= n; i++) {
        cin >> t;
        pre[i] = pre[i - 1] + toPaise(t);
    }
    vector<long long> s(pre.begin() + 1, pre.end());
    sort(s.begin(), s.end());
    string out;
    for (int k = 0; k < q; k++) {
        int type;
        cin >> type;
        if (type == 1) {
            int l, r;
            cin >> l >> r;
            long long p = pre[r] - pre[l - 1], a = llabs(p);
            out += (p < 0 ? "-" : "") + to_string(a / 100) + "." + char('0' + a % 100 / 10) + char('0' + a % 10);
        } else {
            cin >> t;
            auto range = equal_range(s.begin(), s.end(), toPaise(t));
            out += to_string(range.second - range.first);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
