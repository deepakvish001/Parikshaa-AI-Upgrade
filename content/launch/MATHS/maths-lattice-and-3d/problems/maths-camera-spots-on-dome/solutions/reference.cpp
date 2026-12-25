#include <bits/stdc++.h>
using namespace std;

// queries[i] = {lo, hi}. Return one count per query.
vector<long long> countSpots(int R, const vector<pair<int, int>>& queries) {
    int top = 2 * R;
    vector<int> spf(top + 1, 0);
    for (int p = 2; p <= top; p++)
        if (!spf[p])
            for (int m = p; m <= top; m += p)
                if (!spf[m]) spf[m] = p;
    vector<long long> ring(R + 1, 1);
    for (int z = 0; z < R; z++) {
        int a = R - z, b = R + z;
        long long ways = 4;
        while (a > 1 || b > 1) {
            int p = 0;
            if (a > 1) p = spf[a];
            if (b > 1 && (p == 0 || spf[b] < p)) p = spf[b];
            int e = 0;
            while (a > 1 && a % p == 0) a /= p, e++;
            while (b > 1 && b % p == 0) b /= p, e++;
            if (p % 4 == 1) ways *= e + 1;
            else if (p % 4 == 3 && e % 2) ways = 0;
        }
        ring[z] = ways;  // viz: ring
    }
    vector<long long> below(2 * R + 2, 0);
    for (int z = -R; z <= R; z++) below[z + R + 1] = below[z + R] + ring[abs(z)];
    vector<long long> answer;
    for (auto& ask : queries) answer.push_back(below[ask.second + R + 1] - below[ask.first + R]);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, q;
    cin >> R >> q;
    vector<pair<int, int>> queries(q);
    for (auto& ask : queries) cin >> ask.first >> ask.second;
    for (long long v : countSpots(R, queries)) cout << v << '\n';
    return 0;
}
