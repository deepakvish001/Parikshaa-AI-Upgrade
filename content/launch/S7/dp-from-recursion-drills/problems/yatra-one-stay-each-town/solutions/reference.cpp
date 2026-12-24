#include <bits/stdc++.h>
using namespace std;

// each town: {cost1, comfort1, cost2, comfort2, cost3, comfort3}
int bestTrip(int budget, const vector<array<int, 6>>& towns) {
    vector<int> dp(budget + 1, -1);
    dp[0] = 0;
    for (const auto& town : towns) {
        vector<int> nxt(budget + 1, -1);
        for (int k = 0; k < 3; k++) {
            int cost = town[2 * k], comfort = town[2 * k + 1];
            for (int s = cost; s <= budget; s++) {  // viz: stay
                if (dp[s - cost] >= 0 && dp[s - cost] + comfort > nxt[s]) nxt[s] = dp[s - cost] + comfort;
            }
        }
        dp = nxt;
    }
    int best = -1;
    for (int v : dp)
        if (v > best) best = v;
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, budget;
    cin >> n >> budget;
    vector<array<int, 6>> towns(n);
    for (auto& town : towns)
        for (int& x : town) cin >> x;
    cout << bestTrip(budget, towns) << '\n';
    return 0;
}
