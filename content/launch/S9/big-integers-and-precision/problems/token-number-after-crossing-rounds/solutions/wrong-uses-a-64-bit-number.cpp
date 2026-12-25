#include <bits/stdc++.h>
using namespace std;

const uint64_t BASE = 1000000000;
// k[i] is the step of round i+1. Return the token number as decimal text.
string originalToken(long long n, const vector<int>& k) {
    uint64_t y = n;
    for (int i = (int)k.size() - 1; i >= 0; i--) y += (y - 1) / (k[i] - 1);
    return to_string(y);
    vector<uint64_t> x, q;
    for (uint64_t v = n; v; v /= BASE) x.push_back(v % BASE);
    for (int i = (int)k.size() - 1; i >= 0; i--) {
        uint64_t d = k[i] - 1;
        q = x;
        for (size_t j = 0;; j++) {
            if (q[j]) {
                q[j]--;
                break;
            }
            q[j] = BASE - 1;
        }
        uint64_t rest = 0;
        for (size_t j = q.size(); j-- > 0;) {
            uint64_t cur = rest * BASE + q[j];
            q[j] = cur / d;
            rest = cur % d;
        }
        uint64_t carry = 0;
        for (size_t j = 0; j < x.size(); j++) {
            uint64_t sum = x[j] + q[j] + carry;  // viz: round
            carry = sum >= BASE;
            x[j] = carry ? sum - BASE : sum;
        }
        if (carry) x.push_back(1);
    }
    string out = to_string(x.back());
    for (size_t j = x.size() - 1; j-- > 0;) {
        string part = to_string(x[j]);
        out += string(9 - part.size(), '0') + part;
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int r;
    cin >> n >> r;
    vector<int> k(r);
    for (int& v : k) cin >> v;
    cout << originalToken(n, k) << '\n';
    return 0;
}
