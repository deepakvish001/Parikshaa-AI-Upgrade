#include <bits/stdc++.h>
using namespace std;

// cost[i] is the price of a support at metre i, 1 <= i < n. Return {cost, spans}.
pair<long long, int> buildBridge(int n, int low, int high, const vector<long long>& cost) {
    vector<pair<long long, int>> best(n + 1, {-1, 0});
    best[0] = {0, 0};
    vector<int> q(n + 1);
    int head = 0, tail = 0;
    for (int i = low; i <= n; i++) {
        int j = i - low;
        if (best[j].first >= 0) {
            while (tail > head && best[q[tail - 1]] >= best[j]) tail--;
            q[tail++] = j;
        }
        while (head < tail && q[head] < i - high) head++;
        if (head < tail) {
            best[i] = {best[q[head]].first + (i < n ? cost[i] : 0), best[q[head]].second + 1};  // viz: place
        }
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, low, high;
    cin >> n >> low >> high;
    vector<long long> cost(n + 1, 0);
    for (int i = 1; i < n; i++) cin >> cost[i];
    auto answer = buildBridge(n, low, high, cost);
    if (answer.first < 0) cout << -1 << '\n';
    else cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
