#include <bits/stdc++.h>
using namespace std;

// All lists use indexes 1..n. Return the smallest cost, or -1.
long long cheapestMoves(int n, const vector<int>& p, const vector<int>& have, const vector<int>& want,
                        const vector<int>& cost) {
    vector<long long> extra(n + 1, 0), sends(n + 1, 0);
    for (int v = 1; v <= n; v++) extra[v] = have[v] - want[v];
    for (int v = n; v > 1; v--) extra[p[v]] += extra[v];
    if (extra[1] != 0) return -1;
    for (int v = 2; v <= n; v++) {
        sends[v] = sends[p[v]] + extra[v];  // viz: link
    }
    vector<pair<long long, int>> order;
    long long total = 0, seen = 0, shift = 0;
    for (int v = 1; v <= n; v++) {
        order.push_back({sends[v], cost[v]});
        total += cost[v];
    }
    sort(order.begin(), order.end());
    for (auto& [level, c] : order) {
        seen += c;
        if (2 * seen >= total) {
            shift = level;
            break;
        }
    }
    long long answer = 0;
    for (auto& [level, c] : order) answer += c * llabs(level - shift);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1, 0), have(n + 1), want(n + 1), cost(n + 1);
    for (int i = 2; i <= n; i++) cin >> p[i];
    for (int i = 1; i <= n; i++) cin >> have[i];
    for (int i = 1; i <= n; i++) cin >> want[i];
    for (int i = 1; i <= n; i++) cin >> cost[i];
    cout << cheapestMoves(n, p, have, want, cost) << '\n';
    return 0;
}
