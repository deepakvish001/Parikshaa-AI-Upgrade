#include <bits/stdc++.h>
using namespace std;

// Return the sum of a * b over all dishes. Dishes not listed are 0.
long long sparseDot(const vector<int>& aDish, const vector<int>& aValue, const vector<int>& bDish, const vector<int>& bValue) {
    if (aDish.size() > bDish.size()) return sparseDot(bDish, bValue, aDish, aValue);
    unordered_map<int, int> other;
    for (size_t i = 0; i < bDish.size(); i++) other[bDish[i]] = bValue[i];
    long long total = 0;
    for (size_t i = 0; i < aDish.size(); i++) {
        auto it = other.find(aDish[i]);
        if (it != other.end()) total += (long long)aValue[i] * it->second;  // viz: look
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p, q;
    cin >> n >> p >> q;
    vector<int> aDish(p), aValue(p), bDish(q), bValue(q);
    for (int i = 0; i < p; i++) cin >> aDish[i] >> aValue[i];
    for (int i = 0; i < q; i++) cin >> bDish[i] >> bValue[i];
    cout << sparseDot(aDish, aValue, bDish, bValue) << '\n';
    return 0;
}
