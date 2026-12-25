#include <bits/stdc++.h>
using namespace std;

vector<int> kthCrowded(int n, int k, const vector<int>& parent, const vector<int>& r) {
    vector<vector<int>> best(n + 1);
    for (int i = 1; i <= n; i++) best[i] = {r[i]};
    vector<int> answer(n, -1);
    for (int i = n; i > 0; i--) {
        if ((int)best[i].size() >= k) answer[i - 1] = best[i][k - 1];  // viz: done
        if (i > 1) {
            int p = parent[i];
            vector<int> both;
            merge(best[p].begin(), best[p].end(), best[i].begin(), best[i].end(), back_inserter(both), greater<int>());
            if ((int)both.size() > k) both.resize(k);
            best[p] = both;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> r(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> r[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int x : kthCrowded(n, k, parent, r)) cout << x << ' ';
    cout << '\n';
    return 0;
}
