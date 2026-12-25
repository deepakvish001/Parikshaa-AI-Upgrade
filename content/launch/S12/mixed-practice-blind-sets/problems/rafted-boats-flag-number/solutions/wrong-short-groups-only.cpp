#include <bits/stdc++.h>
using namespace std;

// Return the number of runs whose OR equals their length.
long long matchingGroups(const vector<int>& a) {
    vector<array<int, 3>> groups, fresh;  // value, smallest start, largest start
    long long total = 0;
    for (int r = 0; r < (int)a.size(); r++) {
        fresh.clear();
        fresh.push_back({a[r], r, r});
        for (const auto& g : groups) {
            int value = g[0] | a[r];
            if (fresh.back()[0] == value) fresh.back()[1] = g[1];
            else fresh.push_back({value, g[1], g[2]});
        }
        groups = fresh;  // viz: end
        for (const auto& g : groups) {
            int start = r + 1 - g[0];
            if (g[0] <= 32 && g[1] <= start && start <= g[2]) total++;  // viz: hit
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << matchingGroups(a) << '\n';
    return 0;
}
