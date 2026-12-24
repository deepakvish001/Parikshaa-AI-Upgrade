#include <bits/stdc++.h>
using namespace std;

long long longestWet(int n, int k, const vector<int>& parent, const vector<int>& len) {
    vector<long long> best(n + 1, 0), chains;
    for (int i = n; i > 1; i--) {
        int p = parent[i];
        long long reach = best[i] + len[i];
        if (reach > best[p]) swap(reach, best[p]);  // viz: join
        if (reach) chains.push_back(reach);
    }
    chains.push_back(best[1]);
    sort(chains.rbegin(), chains.rend());
    long long total = 0;
    for (int i = 0; i < k && i < (int)chains.size(); i++) total += chains[i];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> parent(n + 1, 0), len(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> len[i];
    cout << longestWet(n, k, parent, len) << '\n';
    return 0;
}
