#include <bits/stdc++.h>
using namespace std;

// home[i] (i = 1..n) is where the sari on hook i belongs. Return the swaps.
vector<pair<int, int>> planSwaps(int n, const vector<int>& home) {
    vector<int> at = home;
    vector<pair<int, int>> swaps;
    for (int target = n; target >= 1; target--) {
        int pos = 1;
        while (at[pos] != target) pos++;
        for (int j = pos + 1; j <= target; j++) {
            if (at[j] <= pos) {
                swaps.push_back({pos, j});  // viz: swap
                std::swap(at[pos], at[j]);
                pos = j;
            }
        }
    }
    return swaps;
}

int main() {
    int n;
    cin >> n;
    vector<int> home(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> home[i];
    auto swaps = planSwaps(n, home);
    cout << swaps.size() << '\n';
    for (auto& s : swaps) cout << s.first << ' ' << s.second << '\n';
    return 0;
}
