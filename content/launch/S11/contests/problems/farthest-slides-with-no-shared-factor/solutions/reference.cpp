#include <bits/stdc++.h>
using namespace std;

static const int TOP = 100001;
static int cnt_of[TOP];
static vector<pair<int, int>> signed_divisors[TOP];

static void prepare(int x) {
    if (!signed_divisors[x].empty()) return;
    signed_divisors[x].push_back({1, 1});
    int rest = x;
    for (int p = 2; p * p <= rest; p++) {
        if (rest % p) continue;
        while (rest % p == 0) rest /= p;
        size_t have = signed_divisors[x].size();
        for (size_t k = 0; k < have; k++) signed_divisors[x].push_back({signed_divisors[x][k].first * p, -signed_divisors[x][k].second});
    }
    if (rest > 1) {
        size_t have = signed_divisors[x].size();
        for (size_t k = 0; k < have; k++) signed_divisors[x].push_back({signed_divisors[x][k].first * rest, -signed_divisors[x][k].second});
    }
}

static void change(int x, int delta) {
    for (auto& d : signed_divisors[x]) cnt_of[d.first] += delta;
}

pair<int, int> farthestPair(const vector<int>& a) {
    int n = a.size();
    for (int x : a) {
        prepare(x);
        change(x, 1);
    }
    int best = 0, start = 0, low = 0;
    for (int i = 0; i < n; i++) {
        int need = i + best + 1;  // viz: at
        while (low < need && low < n) change(a[low++], -1);
        while (low < n) {
            long long coprime = 0;
            for (auto& d : signed_divisors[a[i]]) coprime += (long long)d.second * cnt_of[d.first];
            if (coprime <= 0) break;
            best++, start = i + 1;  // viz: grow
            change(a[low++], -1);
        }
    }
    return {best, start};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [best, start] = farthestPair(a);
    if (best == 0) cout << -1 << '\n';
    else cout << best << ' ' << start << '\n';
    return 0;
}
