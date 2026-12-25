#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long countTyings(int n, const vector<pair<int, int>>& ties) {
    vector<long long> fact(n + 2, 1), inverse(n + 2, 1);
    for (int i = 1; i <= n + 1; i++) fact[i] = fact[i - 1] * i % MOD;
    long long result = 1, base = fact[n + 1];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse[n + 1] = result;
    for (int i = n + 1; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    auto regions = [&](int free) -> long long {
        if (free % 2) return 0;
        return fact[free] * inverse[free / 2] % MOD * inverse[free / 2 + 1] % MOD;
    };
    vector<int> other(n + 1, 0);
    for (auto [a, b] : ties) other[a] = b, other[b] = a;
    long long total = 1;
    vector<int> waiting, free = {0};
    int left = n - 2 * (int)ties.size();
    if (regions(left)) {
        bool clash = false;
        vector<int> open;
        for (int p = 1; p <= n; p++) {
            if (!other[p]) continue;
            if (other[p] > p) open.push_back(other[p]);
            else {
                clash |= open.back() != p;
                open.pop_back();
            }
        }
        return clash ? 0 : regions(left);
    }
    for (int peg = 1; peg <= n; peg++) {
        int mate = other[peg];
        if (!mate) free.back()++;
        else if (mate > peg) {
            waiting.push_back(mate);
            free.push_back(0);  // viz: open
        } else {
            if (waiting.back() != peg) return 0;
            waiting.pop_back();
            total = total * regions(free.back()) % MOD;  // viz: close
            free.pop_back();
        }
    }
    return total * regions(free[0]) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> ties(m);
    for (auto& t : ties) cin >> t.first >> t.second;
    cout << countTyings(n, ties) << '\n';
    return 0;
}
