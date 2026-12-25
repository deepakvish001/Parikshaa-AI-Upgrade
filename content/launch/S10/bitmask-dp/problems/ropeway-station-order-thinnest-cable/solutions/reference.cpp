#include <bits/stdc++.h>
using namespace std;

// groups[k] = {s, c}; s[i] is '1' when village i is on the list. Return the value.
int thinnestCable(int n, const vector<pair<string, int>>& groups) {
    int size = 1 << n;
    vector<int> inside(size, 0), best(size, 0);
    int people = 0;
    for (auto& [s, c] : groups) {
        int mask = 0;
        for (int i = 0; i < n; i++)
            if (s[i] == '1') mask |= 1 << i;
        inside[mask] += c;
        people += c;
    }
    for (int i = 0; i < n; i++)
        for (int mask = 0; mask < size; mask++)
            if (mask >> i & 1) inside[mask] += inside[mask ^ 1 << i];
    for (int mask = 1; mask < size; mask++) {
        int low = INT_MAX;
        for (int rest = mask; rest; rest &= rest - 1) low = min(low, best[mask ^ (rest & -rest)]);
        int load = people - inside[mask] - inside[size - 1 - mask];
        best[mask] = max(low, load);  // viz: set
    }
    return best[size - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<string, int>> groups(m);
    for (auto& [s, c] : groups) cin >> s >> c;
    cout << thinnestCable(n, groups) << '\n';
    return 0;
}
