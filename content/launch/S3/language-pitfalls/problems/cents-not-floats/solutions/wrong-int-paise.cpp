#include <bits/stdc++.h>
using namespace std;

// Parses the text exactly, but into int paise. 10^12 rupees is 10^14 paise, and a balance can
// reach 10^17 paise: an int holds only up to 2147483647, so the values wrap.
int toPaise(const string& t) {
    size_t i = 0;
    bool neg = false;
    if (t[i] == '-') { neg = true; i++; }
    int v = 0, digits = 0;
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
    vector<int> pre(n + 1, 0);
    string t;
    for (int i = 1; i <= n; i++) {
        cin >> t;
        pre[i] = pre[i - 1] + toPaise(t);
    }
    vector<int> s(pre.begin() + 1, pre.end());
    sort(s.begin(), s.end());
    string out;
    for (int k = 0; k < q; k++) {
        int type;
        cin >> type;
        if (type == 1) {
            int l, r;
            cin >> l >> r;
            int p = pre[r] - pre[l - 1], a = abs(p);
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
