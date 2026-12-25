#include <bits/stdc++.h>
using namespace std;

// Return {vaults, ways}, or {-1, 0} if it is impossible.
pair<int, int> fewestVaults(int n, int K, int G, const vector<int>& c, const vector<int>& h, const vector<string>& reads) {
    int full = 1 << K;
    vector<int> masks(n, 0), use(full, 0);  // use[X]: hands that find work if only X counts and never runs empty
    for (int i = 0; i < n; i++) {
        for (int b = 0; b < K; b++) masks[i] |= (reads[i][b] - '0') << b;
    }
    for (int j = 1; j <= 3; j++) {
        // met[t][A]: explorers with at least j hands and t matches so far; they need j matches
        vector<vector<int>> met(j, vector<int>(full, 0));
        int crew = 0;
        for (int i = 0; i < n; i++) {
            if (h[i] >= j) met[0][masks[i]]++, crew++;
        }
        for (int b = 0; b < K; b++) {
            for (int X = 0; X < full; X++) {
                if (X >> b & 1) continue;
                for (int t = j - 1; t >= 0; t--) {
                    int cannot = met[t][X], can = met[t][X | 1 << b];
                    met[t][X] = cannot + can;
                    met[t][X | 1 << b] = cannot + (t ? met[t - 1][X | 1 << b] : 0);
                }
            }
        }
        for (int X = 0; X < full; X++) {
            use[X] += crew;
            for (int t = 0; t < j; t++) use[X] -= met[t][X];
        }
    }
    for (int X = 0; X < full; X++) {
        use[X] = 0;
        for (int i = 0; i < n; i++) {
            int have = 0;
            for (int left = masks[i] & X; left && have < h[i]; left &= left - 1) have++;
            use[X] += have;
        }
    }
    vector<int> stock(full, 0), best(full), ways(K + 1, 0);
    for (int X = 0; X < full; X++) {
        for (int b = 0; b < K; b++) stock[X] += X >> b & 1 ? c[b] : 0;
        best[X] = use[X] - stock[X];
    }
    for (int b = 0; b < K; b++) {
        for (int U = 0; U < full; U++) {
            if (U >> b & 1) best[U] = min(best[U], best[U ^ 1 << b]);
        }
    }
    for (int U = 0; U < full; U++) {
        int total = best[U] + stock[U];
        if (total >= G) ways[__builtin_popcount(U)]++;  // viz: opened
    }
    for (int size = 0; size <= K; size++) {
        if (ways[size]) return {size, ways[size]};
    }
    return {-1, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K, G;
    cin >> n >> K >> G;
    vector<int> c(K), h(n);
    vector<string> reads(n);
    for (int& x : c) cin >> x;
    for (int i = 0; i < n; i++) cin >> h[i] >> reads[i];
    auto [vaults, ways] = fewestVaults(n, K, G, c, h, reads);
    if (vaults < 0) cout << -1 << '\n';
    else cout << vaults << ' ' << ways << '\n';
    return 0;
}
