#include <bits/stdc++.h>
using namespace std;

// draws[0] is d_n, draws[1] is d_(n-1), ... Return the contestants of seats 1..n.
vector<int> seatingAfter(int n, const vector<int>& draws, long long rounds) {
    vector<int> ans(n + 1, 0), come(n + 1);
    for (int s = 0; s <= n; s++) come[s] = s;
    for (int i = n; i >= 2; i--) {
        int j = draws[n - i];
        swap(come[i], come[j]);  // viz: swap
    }
    for (int start = 1; start <= n; start++) {
        if (ans[start]) continue;
        vector<int> cycle = {start};
        while (come[cycle.back()] != start) cycle.push_back(come[cycle.back()]);
        int length = cycle.size();
        int shift = abs((int)rounds % length);
        for (int k = 0; k < length; k++) {
            ans[cycle[k]] = cycle[(k + shift) % length];  // viz: place
        }
    }
    return vector<int>(ans.begin() + 1, ans.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long rounds;
    cin >> n >> rounds;
    vector<int> draws(n - 1);
    for (int& d : draws) cin >> d;
    vector<int> ans = seatingAfter(n, draws, rounds);
    for (int i = 0; i < n; i++) cout << ans[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
