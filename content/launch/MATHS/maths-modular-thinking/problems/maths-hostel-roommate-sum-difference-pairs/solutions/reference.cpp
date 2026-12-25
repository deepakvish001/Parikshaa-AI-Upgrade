#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs that follow both rules.
long long countRoomPairs(int k, int m, const vector<int>& a) {
    map<pair<int, int>, int> seen;
    long long total = 0;
    for (int x : a) {
        pair<int, int> want = {(k - x % k) % k, x % m};
        auto it = seen.find(want);
        if (it != seen.end()) total += it->second;  // viz: ask
        seen[{x % k, x % m}]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countRoomPairs(k, m, a) << '\n';
    return 0;
}
