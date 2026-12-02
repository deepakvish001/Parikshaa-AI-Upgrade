#include <bits/stdc++.h>
using namespace std;

// Mistake (algorithm): counts with an unordered_map, which is right, but prints the days in the
// map's own order. An unordered_map keeps no order, so the days do not come out increasing.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    unordered_map<int, int> cnt;
    for (int k = 0; k < m; k++) {
        int x;
        cin >> x;
        cnt[x + 1]++; cnt[x + 3]++; cnt[x + 7]++; cnt[x + 21]++;
    }
    cout << cnt.size() << "\n";
    for (auto& [day, c] : cnt) cout << day << " " << c << "\n";
    return 0;
}
