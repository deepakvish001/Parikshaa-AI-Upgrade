#include <bits/stdc++.h>
using namespace std;

static long long sizes[100], ways[101][41];

long long upto(long long x, int need, int n) {
    if (x <= 0) return 0;
    int i = n - 1;
    while (sizes[i] > x) i--;
    long long total = 0;
    while (i >= 0 && need > 0) {
        if (sizes[i] <= x) {  // viz: size
            total += ways[i][need];
            x -= sizes[i];
            need--;
            i -= 2;
        } else {
            i--;
        }
    }
    return total + (need == 0);
}
// Each query is {L, R, k}. Return the counts.
vector<long long> countDoses(const vector<array<long long, 3>>& queries) {
    sizes[0] = 1;
    sizes[1] = 2;
    int n = 2;
    while (sizes[n - 1] <= 1000000000000000LL) {
        sizes[n] = sizes[n - 1] + sizes[n - 2];
        n++;
    }
    for (int i = 0; i <= n; i++) ways[i][0] = 1;
    ways[1][1] = 1;
    for (int i = 2; i <= n; i++)
        for (int j = 1; j <= 40; j++) ways[i][j] = ways[i - 1][j] + ways[i - 2][j - 1];
    vector<long long> res;
    for (const auto& [low, r, k] : queries) res.push_back(upto(r, (int)k, n) - upto(low - 1, (int)k, n));
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<array<long long, 3>> queries(t);
    for (auto& q : queries) cin >> q[0] >> q[1] >> q[2];
    for (long long v : countDoses(queries)) cout << v << '\n';
    return 0;
}
