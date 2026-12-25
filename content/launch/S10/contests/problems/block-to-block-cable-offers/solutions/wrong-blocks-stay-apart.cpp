#include <bits/stdc++.h>
using namespace std;

int rootOf(vector<int>& up, int x) {
    while (up[x] != x) {
        up[x] = up[up[x]];
        x = up[x];
    }
    return x;
}

long long cheapestNetwork(int n, vector<array<int, 5>> offers) {
    vector<int> group(n + 1), skip(n + 1);
    for (int i = 0; i <= n; i++) group[i] = skip[i] = i;
    sort(offers.begin(), offers.end(), [](const array<int, 5>& p, const array<int, 5>& r) { return p[4] < r[4]; });
    long long total = 0;
    int parts = n;
    for (auto& [a, b, c, d, w] : offers) {
        for (auto [left, right] : {pair<int, int>{a, b}, pair<int, int>{c, d}}) {
            for (int i = rootOf(skip, left); i < right; i = rootOf(skip, i + 1)) {
                int x = rootOf(group, i), y = rootOf(group, i + 1);
                if (x != y) {
                    group[x] = y;
                    total += w;  // viz: join
                    parts--;
                }
                skip[i] = i + 1;
            }
        }
        int x = rootOf(group, a), y = rootOf(group, c);
        if (x == -1) {
            group[x] = y;
            total += w;
            parts--;
        }
    }
    return parts == 1 ? total : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 5>> offers(q);
    for (auto& offer : offers)
        for (int& value : offer) cin >> value;
    cout << cheapestNetwork(n, offers) << '\n';
    return 0;
}
