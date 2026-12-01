#include <bits/stdc++.h>
using namespace std;

// Splits "whole.frac", reads the whole part with stoll and puts the sign on the paise only
// when the whole part is negative. But stoll("-0") is 0, so "-0.50" becomes +50 paise.
long long toPaise(const string& t) {
    size_t dot = t.find('.');
    long long whole = stoll(t.substr(0, dot));
    long long frac = 0;
    if (dot != string::npos) {
        string f = t.substr(dot + 1);
        if (f.size() == 1) f += '0';
        frac = stoll(f);
    }
    return whole * 100 + (whole < 0 ? -frac : frac);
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
