#include <bits/stdc++.h>
using namespace std;

// d[i] is the count for pole i+1. Fill out with {u, v, t} and return true, or return false.
bool hangStrings(int n, const vector<int>& d, vector<array<int, 3>>& out) {
    int total = 0;
    long long biggest = 0;
    for (int x : d) {
        total += x;
        biggest = std::max(biggest, (long long)x);
    }
    if (total % 2 || 2 * biggest > total) return false;
    long long half = total / 2;
    int size = 1;
    while (size < n) size *= 2;
    vector<int> tree(2 * size, 0);
    for (int i = 0; i < n; i++) tree[size + i] = d[i];
    for (int x = size - 1; x > 0; x--) tree[x] = std::max(tree[2 * x], tree[2 * x + 1]);
    auto put = [&](int i, int value) {
        int x = size + i;
        tree[x] = value;
        for (x /= 2; x; x /= 2) tree[x] = std::max(tree[2 * x], tree[2 * x + 1]);
    };
    vector<int> need = d, ring;
    for (int i = n - 1; i >= 0; i--)
        if (d[i]) ring.push_back(i);
    while (!ring.empty() && tree[1] < half) {
        int u = ring.back();
        ring.pop_back();
        int v = ring.back();
        ring.pop_back();
        put(u, 0);
        put(v, 0);
        int t = std::min({(long long)need[u], (long long)need[v], half - tree[1]});
        out.push_back({u + 1, v + 1, t});  // viz: pair
        half -= t;
        for (int i : {v, u}) {
            need[i] -= t;
            put(i, need[i]);
            if (need[i]) ring.push_back(i);
        }
    }
    if (!ring.empty()) {
        int big = 1;
        while (big < size) big = tree[2 * big] == tree[1] ? 2 * big : 2 * big + 1;
        big -= size;
        while (!ring.empty()) {
            int i = ring.back();
            ring.pop_back();
            if (i != big) out.push_back({big + 1, i + 1, need[i]});  // viz: star
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n);
    for (int& x : d) cin >> x;
    vector<array<int, 3>> out;
    if (!hangStrings(n, d, out)) {
        cout << "NO\n";
        return 0;
    }
    cout << "YES\n" << out.size() << '\n';
    for (auto& b : out) cout << b[0] << ' ' << b[1] << ' ' << b[2] << '\n';
    return 0;
}
