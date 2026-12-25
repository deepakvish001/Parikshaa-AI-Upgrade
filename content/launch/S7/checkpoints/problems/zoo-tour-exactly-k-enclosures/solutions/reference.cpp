#include <bits/stdc++.h>
using namespace std;

// parent[i], length[i] and joy[i] are for enclosure i; index 0 is not used.
long long bestTour(int k, const vector<int>& parent, const vector<long long>& length, const vector<long long>& joy) {
    int n = joy.size() - 1;
    const long long none = -1000000000000000000LL;
    vector<vector<long long>> best(n + 1);
    for (int i = 1; i <= n; i++) best[i] = {none, joy[i]};
    for (int child = n; child >= 2; child--) {
        int up = parent[child];
        const vector<long long>& a = best[up];
        const vector<long long>& b = best[child];
        int as = a.size(), bs = b.size();
        int size = min(k, as + bs - 2);
        vector<long long> cur(size + 1, none);
        for (int i = 0; i < as && i <= size; i++) cur[i] = a[i];
        for (int i = 1; i < as && i < size; i++)
            for (int j = 1; j < bs && i + j <= size; j++)
                cur[i + j] = max(cur[i + j], a[i] + b[j] - 2 * length[child]);
        best[up] = cur;  // viz: merge
        vector<long long>().swap(best[child]);
    }
    return best[1][k];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> joy(n + 1, 0), length(n + 1, 0);
    vector<int> parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> joy[i];
    for (int i = 2; i <= n; i++) cin >> parent[i] >> length[i];
    cout << bestTour(k, parent, length, joy) << '\n';
    return 0;
}
