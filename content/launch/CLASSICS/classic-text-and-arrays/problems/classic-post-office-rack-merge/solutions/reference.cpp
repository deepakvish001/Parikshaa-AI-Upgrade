#include <bits/stdc++.h>
using namespace std;

// rack has size m + n; change it in place.
void mergeBundles(vector<int>& rack, int m, const vector<int>& bundle, int n) {
    int i = m - 1, j = n - 1, slot = m + n - 1;
    while (j >= 0) {
        if (i >= 0 && rack[i] > bundle[j]) rack[slot] = rack[i--];
        else rack[slot] = bundle[j--];
        slot--;  // viz: place
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<int> rack(m + n, 0), bundle(n);
    for (int i = 0; i < m; i++) cin >> rack[i];
    for (int i = 0; i < n; i++) cin >> bundle[i];
    mergeBundles(rack, m, bundle, n);
    for (int i = 0; i < m + n; i++) cout << rack[i] << (i + 1 < m + n ? ' ' : '\n');
    return 0;
}
