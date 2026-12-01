#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> w(n + 1);
    for (int i = 1; i <= n; i++) cin >> w[i];
    // first[v] = the first (smallest) 1-based position where weight v was seen.
    unordered_map<long long, int> first;
    first.reserve(2 * n + 1);
    for (int j = 1; j <= n; j++) {
        long long x = w[j];
        long long need = t - x;  // viz: look
        // Look before storing x, so a tiffin never pairs with itself.
        auto it = first.find(need);
        if (it != first.end()) {
            cout << it->second << " " << j << "\n";  // viz: found
            return 0;
        }
        // emplace does nothing when x is already there, so the first position stays.
        first.emplace(x, j);  // viz: store
    }
    cout << -1 << "\n";
    return 0;
}
