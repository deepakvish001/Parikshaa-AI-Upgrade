#include <bits/stdc++.h>
using namespace std;

vector<int> offerSavings(int n, vector<array<int, 3>> quotes, const vector<array<int, 3>>& offers) {
    const int never = 1000000000;
    vector<int> up(n + 1), paid(n + 1, never), size(n + 1, 1);
    for (int i = 0; i <= n; i++) up[i] = i;
    sort(quotes.begin(), quotes.end(), [](const array<int, 3>& a, const array<int, 3>& b) { return a[2] < b[2]; });
    for (auto [u, v, c] : quotes) {
        while (up[u] != u) u = up[u];
        while (up[v] != v) v = up[v];
        if (u == v) continue;
        if (size[u] > size[v]) std::swap(u, v);
        up[u] = v;
        paid[u] = c;  // viz: join
        size[v] += size[u];
    }
    vector<int> savings;
    for (auto [u, v, c] : offers) {
        int dearest = 0;
        while (u != v) {
            if (paid[u] > paid[v]) std::swap(u, v);
            dearest = paid[u];
            u = up[u];
        }
        savings.push_back(std::max(0, dearest - c));
    }
    return savings;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> quotes(m), offers(q);
    for (auto& e : quotes) cin >> e[0] >> e[1] >> e[2];
    for (auto& e : offers) cin >> e[0] >> e[1] >> e[2];
    for (int x : offerSavings(n, quotes, offers)) cout << x << '\n';
    return 0;
}
