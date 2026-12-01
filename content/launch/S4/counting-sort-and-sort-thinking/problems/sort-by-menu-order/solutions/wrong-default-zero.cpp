#include <bits/stdc++.h>
using namespace std;

// Mistake: looks up the menu place with pos[x] on a std::map. For a dish that is not on the
// menu, operator[] quietly creates the entry with place 0, so those dishes are sorted in
// with the first menu dish instead of going to the end.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    map<long long, int> pos;
    for (int i = 0; i < m; i++) pos[b[i]] = i;
    vector<pair<int, long long>> plates(n);
    for (int i = 0; i < n; i++) plates[i] = {pos[a[i]], a[i]};
    sort(plates.begin(), plates.end());
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << plates[i].second;
    cout << "\n";
    return 0;
}
