#include <bits/stdc++.h>
using namespace std;

// Return {p, q, moves} for the simplest fraction in [a/b, c/d).
vector<long long> gateRatio(long long a, long long b, long long c, long long d) {
    long long lp = 0, lq = 1, rp = 1, rq = 0, moves = 0;
    while (true) {
        long long mp = lp + rp, mq = lq + rq, k;
        if (mp * b < a * mq) {
            k = (a * lq - lp * b - 1) / (rp * b - a * rq);
            lp += k * rp;
            lq += k * rq;
        } else if (mp * d >= c * mq) {
            k = (rp * d - c * rq) / (c * lq - lp * d);
            rp += k * lp;
            rq += k * lq;
        } else {
            return {mp, mq, moves};  // viz: done
        }
        moves += k;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b, c, d;
        cin >> a >> b >> c >> d;
        vector<long long> res = gateRatio(a, b, c, d);
        cout << res[0] << ' ' << res[1] << ' ' << res[2] << '\n';
    }
    return 0;
}
