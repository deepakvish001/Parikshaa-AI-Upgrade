#include <bits/stdc++.h>
using namespace std;

// Bug: counts ALL entries first, then adds count[K - a_i] for every i and halves the total.
// Halving fixes "each pair counted 2 times", but when 2 * a_i = K the entry also pairs with
// ITSELF. For 5 5 5 5 5 and K = 10 it gives 25 / 2 = 12 instead of 10.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    unordered_map<long long, long long> count;
    for (auto& x : a) {
        cin >> x;
        count[x]++;
    }
    long long total = 0;
    for (long long x : a) {
        auto it = count.find(k - x);
        if (it != count.end()) total += it->second;
    }
    cout << total / 2 << '\n';
    return 0;
}
