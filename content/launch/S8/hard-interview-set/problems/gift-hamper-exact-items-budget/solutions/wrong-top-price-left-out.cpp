#include <bits/stdc++.h>
using namespace std;

static vector<vector<long long>> bySize(const vector<long long>& items) {
    int m = items.size();
    vector<vector<long long>> groups(m + 1);
    for (int mask = 0; mask < (1 << m); mask++) {
        long long s = 0;
        for (int i = 0; i < m; i++)
            if (mask >> i & 1) s += items[i];
        groups[__builtin_popcount(mask)].push_back(s);
    }
    for (auto& g : groups) sort(g.begin(), g.end());
    return groups;
}

long long countHampers(const vector<long long>& price, int k, long long lo, long long hi) {
    int half = price.size() / 2;
    auto left = bySize(vector<long long>(price.begin(), price.begin() + half));
    auto right = bySize(vector<long long>(price.begin() + half, price.end()));
    long long total = 0;
    for (int c = 0; c < (int)left.size(); c++) {
        if (k - c < 0 || k - c >= (int)right.size()) continue;
        const auto& other = right[k - c];
        for (long long s : left[c]) {
            total += lower_bound(other.begin(), other.end(), hi - s) - lower_bound(other.begin(), other.end(), lo - s);  // viz: match
        }
    }
    return total;
}

int main() {
    int n, k;
    long long lo, hi;
    cin >> n >> k >> lo >> hi;
    vector<long long> price(n);
    for (auto& x : price) cin >> x;
    cout << countHampers(price, k, lo, hi) << '\n';
    return 0;
}
