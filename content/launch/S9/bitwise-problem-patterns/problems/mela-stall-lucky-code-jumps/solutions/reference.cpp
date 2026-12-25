#include <bits/stdc++.h>
using namespace std;

static long long upto(long long m) {
    if (m < 0) return 0;
    long long c[4] = {m, 1, m + 1, 0};
    return c[m % 4];
}
// evening i takes stalls l[i], l[i] + 2^s[i], ... up to r[i]. Return the q XOR codes.
vector<long long> luckyCode(int q, const vector<long long>& l, const vector<long long>& r, const vector<int>& s) {
    vector<long long> codes(q);
    for (int i = 0; i < q; i++) {
        int shift = s[i];
        long long count = ((r[i] - l[i]) >> shift) + 1;
        long long first = l[i] >> shift;
        long long high = upto(first + count - 1) ^ upto(first - 1);
        long long low = (count % 2 == 1) ? (l[i] & ((1LL << shift) - 1)) : 0;
        codes[i] = (high << shift) | low;  // viz: eve
    }
    return codes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<long long> l(q), r(q);
    vector<int> s(q);
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i] >> s[i];
    for (long long c : luckyCode(q, l, r, s)) cout << c << '\n';
    return 0;
}
