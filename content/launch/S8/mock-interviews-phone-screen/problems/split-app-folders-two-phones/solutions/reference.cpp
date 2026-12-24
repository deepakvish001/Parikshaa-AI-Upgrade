#include <bits/stdc++.h>
using namespace std;

// parent[v] for v = 2..n, size[v] for v = 1..n. Return {folder, difference}.
pair<int, long long> bestFolder(int n, const vector<int>& parent, const vector<int>& size) {
    vector<long long> under(size.begin(), size.end());
    for (int v = n; v >= 2; v--) {
        under[parent[v]] += under[v];  // viz: add
    }
    long long total = under[1];
    int folder = 2;
    long long difference = llabs(total - 2 * under[2]);
    for (int v = 3; v <= n; v++) {
        long long gap = llabs(total - 2 * under[v]);
        if (gap < difference) {
            difference = gap;
            folder = v;
        }
    }
    return {folder, difference};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), size(n + 1, 0);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    for (int v = 1; v <= n; v++) cin >> size[v];
    auto [folder, difference] = bestFolder(n, parent, size);
    cout << folder << ' ' << difference << '\n';
    return 0;
}
