#include <bits/stdc++.h>
using namespace std;

vector<int> winningMoves(const vector<int>& x, const vector<pair<int, int>>& queries) {
    const int V = 1000000;
    vector<int> spf(V + 1, 0);
    for (int p = 2; p <= V; p++)
        if (!spf[p])
            for (int m = p; m <= V; m += p)
                if (!spf[m]) spf[m] = p;
    int n = x.size();
    vector<int> xors(n + 1, 0);
    vector<array<int, 5>> have(n + 1, array<int, 5>{});
    for (int i = 0; i < n; i++) {
        int v = x[i], total = 0, all = 0;
        array<int, 5> row = have[i];
        while (v > 1) {
            int p = spf[v], e = 0;
            while (v % p == 0) v /= p, e++;
            all += e;
        }
        total = all;
        for (int b = 0; b < 5; b++) row[b] += all >> b & 1;
        xors[i + 1] = xors[i] ^ total;
        have[i + 1] = row;
    }
    vector<int> answer;
    for (auto [l, r] : queries) {
        int nim = xors[r] ^ xors[l - 1];
        int b = nim == 0 ? 0 : 31 - __builtin_clz(nim);
        answer.push_back(nim == 0 ? 0 : have[r][b] - have[l - 1][b]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> x(n);
    for (int& v : x) cin >> v;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int a : winningMoves(x, queries)) cout << a << '\n';
    return 0;
}
