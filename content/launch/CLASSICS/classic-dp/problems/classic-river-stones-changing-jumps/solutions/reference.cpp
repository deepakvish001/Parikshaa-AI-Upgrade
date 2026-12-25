#include <bits/stdc++.h>
using namespace std;

bool canCross(const vector<long long>& stones) {
    int n = stones.size();
    // can[j][k]: stone j can be reached by a jump of length k (k is at most j)
    vector<vector<char>> can(n, vector<char>(n + 2, 0));
    can[0][0] = 1;
    bool any = false;
    for (int i = 1; i < n; i++) {
        bool here = false;
        for (int j = 0; j < i; j++) {
            long long gap = stones[i] - stones[j];
            if (gap > j + 1) continue;
            int d = gap;
            if (can[j][d] || can[j][d - 1] || can[j][d + 1]) can[i][d] = 1, here = true;
        }
        any = here;  // viz: stone
    }
    return any;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> stones(n);
    for (auto& x : stones) cin >> x;
    cout << (canCross(stones) ? "YES" : "NO") << '\n';
    return 0;
}
