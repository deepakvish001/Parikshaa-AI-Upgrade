#include <bits/stdc++.h>
using namespace std;

mt19937 rng((unsigned)chrono::steady_clock::now().time_since_epoch().count());

// Return the smallest house position p with 2 * (weight of houses at positions <= p) >= W.
// Weighted quickselect on a copy: random pivot position, three-way split, keep the side
// that holds the answer. No recursion.
long long weightedMedian(vector<long long> xs, vector<long long> ws) {
    long long totalW = 0;
    for (long long w : ws) totalW += w;
    long long acc = 0;  // weight of the houses already thrown away on the left
    int lo = 0, hi = (int)xs.size() - 1;
    while (true) {
        long long v = xs[lo + (int)(rng() % (unsigned)(hi - lo + 1))];
        int lt = lo, i = lo, gt = hi;  // xs[lo..lt-1] < v, xs[lt..i-1] == v, xs[gt+1..hi] > v
        while (i <= gt) {
            if (xs[i] < v) {
                swap(xs[lt], xs[i]); swap(ws[lt], ws[i]);
                lt++; i++;
            } else if (xs[i] > v) {
                swap(xs[i], xs[gt]); swap(ws[i], ws[gt]);
                gt--;
            } else {
                i++;
            }
        }
        long long wLess = 0, wEqual = 0;
        for (int j = lo; j < lt; j++) wLess += ws[j];
        for (int j = lt; j <= gt; j++) wEqual += ws[j];
        if (2 * (acc + wLess) >= totalW) {
            hi = lt - 1;  // viz: left
        } else if (2 * (acc + wLess + wEqual) >= totalW) {
            return v;  // viz: found
        } else {
            acc += wLess + wEqual;
            lo = gt + 1;  // viz: right
        }
    }
}

// Return the sum of w * |x - p| over all houses. It can reach 2 * 10^18: long long.
long long totalWalk(const vector<long long>& xs, const vector<long long>& ws, long long p) {
    long long total = 0;
    for (size_t i = 0; i < xs.size(); i++) {
        long long d = xs[i] > p ? xs[i] - p : p - xs[i];
        total += ws[i] * d;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> xs(n), ws(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ws[i];
    long long p = weightedMedian(xs, ws);
    cout << p << ' ' << totalWalk(xs, ws, p) << '\n';
    return 0;
}
