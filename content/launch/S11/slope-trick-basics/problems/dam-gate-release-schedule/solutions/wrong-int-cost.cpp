#include <bits/stdc++.h>
using namespace std;

// Vectors are 0-indexed by day. Return the smallest total cost.
long long damCost(long long s, const vector<int>& r, const vector<int>& d, const vector<int>& c,
                  const vector<int>& p, const vector<int>& q) {
    map<long long, long long> piece;  // slope -> length
    long long right = s, total = 0; int value = 0;
    for (size_t i = 0; i < r.size(); i++) {
        right += r[i];
        value += (long long)q[i] * d[i];
        while (!piece.empty() && piece.begin()->first <= -p[i]) {
            total -= piece.begin()->second;
            piece.erase(piece.begin());
        }
        if (d[i] > 0) piece[q[i]] += d[i];
        total += d[i];
        if (total < right) {
            piece[-p[i]] += right - total;
        } else {
            long long extra = total - right;
            while (extra > 0) {
                auto it = piece.begin();
                long long cut = std::min(extra, it->second);
                it->second -= cut;
                extra -= cut;
                if (it->second == 0) piece.erase(it);
            }
        }
        while (right > c[i]) {
            auto it = prev(piece.end());
            long long cut = std::min(right - c[i], it->second);
            value -= it->first * cut;
            it->second -= cut;
            right -= cut;
            if (it->second == 0) piece.erase(it);
        }
        total = right;  // viz: day
    }
    for (auto& [k, len] : piece)
        if (k > 0) value -= k * len;
    return (long long)value;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    cin >> n >> s;
    vector<int> r(n), d(n), c(n), p(n), q(n);
    for (auto* row : {&r, &d, &c, &p, &q})
        for (int& v : *row) cin >> v;
    cout << damCost(s, r, d, c, p, q) << '\n';
    return 0;
}
