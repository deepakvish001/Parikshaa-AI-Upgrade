#include <bits/stdc++.h>
using namespace std;

// Tanks are 1..n, root 1, a missing child is 0. Return the number of tanks.
int longestRoute(int n, long long d, const vector<long long>& height, const vector<int>& left, const vector<int>& right) {
    vector<int> up(n + 1, 1), down(n + 1, 1);
    int best = 1;
    for (int u = n; u >= 1; u--) {
        for (int child : {left[u], right[u]}) {
            if (!child) continue;
            long long step = height[child] - height[u];
            if (step >= 1 && step <= d) up[u] = std::max(up[u], up[child] + 1);
            else if (-step >= 1 && -step <= d) down[u] = std::max(down[u], down[child] + 1);
        }
        best = std::max(best, up[u] + down[u] - 1);  // viz: join
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> height(n + 1, 0);
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> height[i] >> left[i] >> right[i];
    cout << longestRoute(n, d, height, left, right) << '\n';
    return 0;
}
