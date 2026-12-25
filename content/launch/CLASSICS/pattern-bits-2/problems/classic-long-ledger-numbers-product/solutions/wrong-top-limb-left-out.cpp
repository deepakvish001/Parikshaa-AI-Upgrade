#include <bits/stdc++.h>
using namespace std;

// res gets the 2n products by place of a and b, before any carry.
static void karatsuba(const long long* a, const long long* b, int n, long long* res) {
    if (n <= 32) {
        fill(res, res + 2 * n, 0LL);
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) res[i + j] += a[i] * b[j];  // viz: small
        return;
    }
    int h = n / 2, m = n - h;
    karatsuba(a, b, h, res);
    karatsuba(a + h, b + h, m, res + 2 * h);
    vector<long long> sa(m, 0), sb(m, 0), mid(2 * m);
    for (int i = 0; i < h; i++) {
        sa[i] = a[h + i];
        sb[i] = b[h + i];
    }
    for (int i = 0; i < h; i++) {
        sa[i] += a[i];
        sb[i] += b[i];
    }
    karatsuba(sa.data(), sb.data(), m, mid.data());
    for (int i = 0; i < 2 * h; i++) mid[i] -= res[i];
    for (int i = 0; i < 2 * m; i++) mid[i] -= res[2 * h + i];
    for (int i = 0; i < 2 * m; i++) res[h + i] += mid[i];  // viz: join
}

// a and b are strings of digits; return their product as a string.
string multiply(const string& a, const string& b) {
    int n = (max(a.size(), b.size()) + 3) / 4;
    auto limbs = [n](const string& s) {
        vector<long long> out(n, 0);
        int place = 1;
        for (int i = 0; i < (int)s.size(); i++) {
            if (i % 4 == 0) place = 1;
            out[i / 4] += (s[s.size() - 1 - i] - '0') * place;
            place *= 10;
        }
        return out;
    };
    vector<long long> x = limbs(a), y = limbs(b), res(2 * n);
    karatsuba(x.data(), y.data(), n, res.data());
    string out;
    long long carry = 0;
    for (int i = 0; i < 2 * n; i++) {
        long long value = res[i] + carry;
        carry = value / 10000;
        value %= 10000;
        for (int d = 0; d < 4; d++) {
            out += char('0' + value % 10);
            value /= 10;
        }
    }
    while (out.size() > 1 && out.back() == '0') out.pop_back();
    reverse(out.begin(), out.end());
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string a, b;
    cin >> a >> b;
    cout << multiply(a, b) << '\n';
    return 0;
}
