#include <bits/stdc++.h>
using namespace std;

// up[i], crew[i], cost[i] belong to chamber i; index 0 is not used
long long safestPlan(int n, const vector<int>& up, const vector<int>& crew, const vector<int>& cost) {
    const long long INF = 1000000000000000LL;
    long long most = *max_element(cost.begin(), cost.end());
    int far = 1;
    while ((far + 1LL) * (far + 2) * (far + 2) <= 4 * most) far++;
    const int width = far + 2;
    vector<long long> joined((size_t)(n + 1) * width, 0), change((size_t)(n + 1) * width, INF);
    vector<long long> inside(width), bill(n + 1, 0);
    for (int v = n; v >= 1; v--) {
        const long long* sum = &joined[(size_t)v * width];
        const long long* add = &change[(size_t)v * width];
        inside[0] = cost[v] + sum[1];
        for (int k = 1; k <= far; k++) inside[k] = (long long)crew[v] * k * k + sum[far + 1] + add[k];
        bill[v] = *min_element(inside.begin(), inside.begin() + far + 1);  // viz: part
        if (v == 1) break;
        long long* sumUp = &joined[(size_t)up[v] * width];
        long long* addUp = &change[(size_t)up[v] * width];
        long long later = bill[v];  // what v pays when the refuge is one tunnel farther
        for (int k = far + 1; k >= 1; k--) {
            long long pay = bill[v];
            if (k <= far) pay = min(pay, (long long)crew[v] * k * k + sum[k + 1]);
            sumUp[k] += pay;
            addUp[k] = min(addUp[k], inside[k - 1] - bill[v]);
            later = pay;
        }
    }
    return bill[1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> up(n + 1, 0), crew(n + 1, 0), cost(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> up[i];
    for (int i = 1; i <= n; i++) cin >> crew[i];
    for (int i = 1; i <= n; i++) cin >> cost[i];
    cout << safestPlan(n, up, crew, cost) << '\n';
    return 0;
}
