#include <bits/stdc++.h>
using namespace std;

struct Op {
    int t, i;
    long long x;
};

// Posts are numbered from 1. Return the answers of the type 2 requests.
vector<int> convoyEnds(const vector<long long>& v, const vector<Op>& ops) {
    int n = v.size(), size = 1;
    while (size < n) size *= 2;
    vector<long long> total(2 * size, 0), big(2 * size, 0);
    for (int i = 0; i < n; i++) total[size + i] = big[size + i] = v[i];
    for (int k = size - 1; k > 0; k--) {
        total[k] = total[2 * k] + total[2 * k + 1];
        big[k] = max(big[2 * k], big[2 * k + 1]);
    }
    vector<int> out;
    for (const Op& op : ops) {
        int k = size + op.i - 1;
        if (op.t == 1) {
            total[k] = big[k] = op.x;
            for (k /= 2; k; k /= 2) {
                total[k] = total[2 * k] + total[2 * k + 1];
                big[k] = max(big[2 * k], big[2 * k + 1]);
            }
            continue;
        }
        int s = 0;
        long long m = 0;
        int ans = -1;
        while (true) {
            long long top = max(m, big[k]);
            if (s + total[k] - top >= op.x) {
                while (k < size) {
                    k *= 2;
                    top = max(m, big[k]);
                    if (s + total[k] - top < op.x) {
                        s += total[k];
                        m = top;
                        k++;
                    }
                }
                ans = k - size + 1;
                break;
            }
            s += total[k];  // viz: skip
            m = top;
            while (k & 1) k /= 2;
            if (k == 0) break;
            k++;
        }
        out.push_back(ans);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> v(n);
    for (auto& x : v) cin >> x;
    vector<Op> ops(q);
    for (auto& op : ops) cin >> op.t >> op.i >> op.x;
    for (int r : convoyEnds(v, ops)) cout << r << '\n';
    return 0;
}
