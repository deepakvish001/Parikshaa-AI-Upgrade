#include <bits/stdc++.h>
using namespace std;

long long cheapestStands(int n, const vector<int>& cost, const vector<int>& parent) {
    const long long big = 1000000000000000LL;
    vector<long long> underStand(n + 1, 0), openSum(n + 1, 0), extra(n + 1, big), underNear(n + 1, 0), underFar(n + 1, 0);
    long long answer = 0;
    for (int v = n; v >= 1; v--) {
        long long has = cost[v] + underStand[v];
        long long byChild = min(big, openSum[v] + extra[v]);
        long long byParent = underNear[v];
        long long far = min(big, underFar[v]);  // viz: calc
        answer = min({has, byChild, far});
        if (v == 1) break;
        int p = parent[v];
        underStand[p] += min({has, byChild, byParent});
        openSum[p] += answer;
        extra[p] = min(extra[p], has - answer);
        underNear[p] += min(byChild, far);
        underFar[p] = min(big, underFar[p] + byChild);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> cost(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> cost[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << cheapestStands(n, cost, parent) << '\n';
    return 0;
}
