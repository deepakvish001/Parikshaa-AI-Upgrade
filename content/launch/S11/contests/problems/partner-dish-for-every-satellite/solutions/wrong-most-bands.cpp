#include <bits/stdc++.h>
using namespace std;

// w[0..m-1], a[0..n-1]. Return {score, count} for each satellite.
vector<pair<long long, int>> partners(int m, const vector<long long>& w, const vector<int>& a) {
    int size = 1 << m;
    vector<long long> best(size, -(long long)1e18);
    vector<int> ways(size, 0);
    for (int x : a) {
        best[x] = 0;
        ways[x]++;
    }
    for (int b = 0; b < m; b++) {
        int bit = 1 << b;
        for (int start = 0; start < size; start += 2 * bit) {
            for (int lo = start; lo < start + bit; lo++) {
                int hi = lo + bit;
                long long v0 = best[lo], v1 = best[hi];
                int c0 = ways[lo], c1 = ways[hi];
                // the query does not want band b
                if (v0 < v1) {
                    best[lo] = v1;
                    ways[lo] = c1;
                } else if (v0 == v1) {
                    ways[lo] = c0 + c1;
                }
                // the query wants band b
                long long gain = v1 + 1000000000000LL + w[b];
                best[hi] = max(gain, v0);  // viz: merge
                ways[hi] = (gain >= v0 ? c1 : 0) + (v0 >= gain ? c0 : 0);
            }
        }
    }
    vector<pair<long long, int>> answer;
    for (int x : a) {
        int want = size - 1 - x;
        long long own = 0;
        for (int b = 0; b < m; b++)
            if (x >> b & 1) own += w[b];
        int count = ways[want] - (best[want] == 0 ? 1 : 0);
        answer.push_back({own + best[want] % 1000000000000LL, count});
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> w(m);
    for (auto& x : w) cin >> x;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    for (auto& [score, count] : partners(m, w, a)) cout << score << ' ' << count << '\n';
    return 0;
}
