#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}
// p[0] is unused. An operation is {1, i, x, 0} or {2, l, s, r}. Return one value for every type 2.
vector<long long> letterChances(const vector<int>& p, const vector<array<int, 4>>& ops) {
    int n = p.size() - 1;
    vector<long long> ratio(100, 0);
    for (int x = 1; x < 100; x++) ratio[x] = (100 - x) * power(x, M - 2) % M;
    int size = 1;
    while (size < n) size *= 2;
    vector<long long> product(2 * size, 1), total(2 * size, 0);
    auto pull = [&](int k) {
        product[k] = product[2 * k] * product[2 * k + 1] % M;
        total[k] = (total[2 * k] + product[2 * k] * total[2 * k + 1]) % M;  // viz: up
    };
    for (int i = 1; i <= n; i++) product[size + i - 1] = total[size + i - 1] = ratio[p[i]];
    for (int k = size - 1; k > 0; k--) pull(k);
    auto stretch = [&](int a, int b) {
        long long leftP = 1, leftS = 0, rightP = 1, rightS = 0;
        for (int lo = size + a - 1, hi = size + b; lo < hi; lo >>= 1, hi >>= 1) {
            if (lo & 1) {
                leftS = (leftS + leftP * total[lo]) % M;  // viz: left
                leftP = leftP * product[lo] % M;
                lo++;
            }
            if (hi & 1) {
                hi--;
                rightS = (total[hi] + product[hi] * rightS) % M;  // viz: right
                rightP = product[hi] * rightP % M;
            }
        }
        return (leftS + leftP * rightS) % M;
    };
    vector<long long> out;
    for (auto& op : ops) {
        if (op[0] == 1) {
            int k = size + op[1] - 1;
            product[k] = total[k] = ratio[op[2]];
            for (k /= 2; k > 0; k /= 2) pull(k);
        } else {
            long long top = 1 + stretch(op[1] + 1, op[2] - 1);
            long long bottom = 1 + stretch(op[1] + 1, op[3] - 1);
            out.push_back(top % M * power(bottom % M, M - 2) % M);  // viz: answer
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> p[i];
    vector<array<int, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
        if (op[0] == 2) cin >> op[3];
    }
    for (long long x : letterChances(p, ops)) cout << x << '\n';
    return 0;
}
