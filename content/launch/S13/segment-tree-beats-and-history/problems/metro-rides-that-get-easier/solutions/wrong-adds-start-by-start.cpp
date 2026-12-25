#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> crowd(n), rides(n, 0), boards;
    for (int& x : crowd) cin >> x;
    vector<vector<pair<int, int>>> ending(n);
    vector<long long> out(q);
    for (int j = 0; j < q; j++) {
        int l, r;
        cin >> l >> r;
        ending[r - 1].push_back({l - 1, j});
    }
    for (int r = 0; r < n; r++) {
        int before = r - 1;
        while (before >= 0 && crowd[before] >= crowd[r]) before--;
        while (!boards.empty() && crowd[boards.back()] < crowd[r]) boards.pop_back();
        for (int d = (int)boards.size() - 1; d >= 0 && boards[d] > before; d--) rides[boards[d]]++;
        boards.push_back(r);
        for (auto [l, j] : ending[r]) out[j] = accumulate(rides.begin() + l, rides.begin() + r + 1, 0LL);
    }
    for (long long x : out) cout << x << '\n';
}
