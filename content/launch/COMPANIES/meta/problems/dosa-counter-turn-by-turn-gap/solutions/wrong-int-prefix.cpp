#include <bits/stdc++.h>
using namespace std;

// a[0..n-1] are the orders. Return {number of special shifts, longest length}.
pair<long long, int> fairShifts(int n, long long d, const vector<long long>& a) {
    map<long long, pair<long long, int>> seen[2];
    seen[0][0] = {1, 0};
    long long total = 0, found = 0;
    int longest = 0;
    for (int r = 1; r <= n; r++) {
        total = (int)(total + (r % 2 == 1 ? a[r - 1] : -a[r - 1]));
        for (int parity = 0; parity < 2; parity++) {
            auto it = seen[parity].find(parity == 0 ? total - d : total + d);
            if (it != seen[parity].end()) {
                found += it->second.first;
                longest = std::max(longest, r - it->second.second);
            }
        }
        auto& slot = seen[r % 2].try_emplace(total, 0, r).first->second;
        slot.first++;  // viz: store
    }
    return {found, longest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    auto [found, longest] = fairShifts(n, d, a);
    cout << found << ' ' << longest << '\n';
    return 0;
}
