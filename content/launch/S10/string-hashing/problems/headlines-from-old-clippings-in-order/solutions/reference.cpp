#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MODP = (1ULL << 61) - 1;
u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MODP) + (u64)(r >> 61);
    return x >= MODP ? x - MODP : x;
}

// headlines[i] is a list of {l, r} pairs. Return the headline numbers in sorted order.
vector<int> sortHeadlines(const string& page, const vector<vector<pair<int, int>>>& headlines) {
    int n = page.size();
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    u64 base = rng() % (MODP - 1000) + 500;
    vector<u64> value(n + 1, 0), pw(n + 1, 1);
    for (int i = 0; i < n; i++) {
        value[i + 1] = (mulmod(value[i], base) + page[i]) % MODP;
        pw[i + 1] = mulmod(pw[i], base);
    }
    auto same = [&](int x, int y, int len) {
        u64 a = (value[x + len] + MODP - mulmod(value[x], pw[len])) % MODP;
        u64 b = (value[y + len] + MODP - mulmod(value[y], pw[len])) % MODP;
        return a == b;
    };
    auto before = [&](int a, int b) {
        const auto &first = headlines[a], &second = headlines[b];
        size_t i = 0, j = 0;
        int x = first[0].first - 1, xe = first[0].second;
        int y = second[0].first - 1, ye = second[0].second;
        while (true) {
            int len = min(xe - x, ye - y);  // viz: piece
            if (!same(x, y, len)) {
                int lo = 0, hi = len - 1;
                while (lo < hi) {
                    int mid = (lo + hi + 1) / 2;
                    if (same(x, y, mid)) lo = mid;
                    else hi = mid - 1;
                }
                return page[x + lo] < page[y + lo];  // viz: differ
            }
            x += len;
            y += len;
            if (x == xe && ++i < first.size()) x = first[i].first - 1, xe = first[i].second;
            if (y == ye && ++j < second.size()) y = second[j].first - 1, ye = second[j].second;
            if (i == first.size() || j == second.size()) break;
        }
        if (i == first.size() && j == second.size()) return a < b;
        return i == first.size();  // viz: ended
    };
    vector<int> order(headlines.size());
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), before);
    for (int& k : order) k++;
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, h;
    string page;
    cin >> n >> h >> page;
    vector<vector<pair<int, int>>> headlines(h);
    for (auto& list : headlines) {
        int t;
        cin >> t;
        list.resize(t);
        for (auto& [l, r] : list) cin >> l >> r;
    }
    for (int k : sortHeadlines(page, headlines)) cout << k << ' ';
    cout << '\n';
    return 0;
}
