#include <bits/stdc++.h>
using namespace std;

static int parentOf[40005];
static int root(int x) {
    while (parentOf[x] != x) x = parentOf[x] = parentOf[parentOf[x]];
    return x;
}
// a[0], b[0] belong to the first station. Return the smallest total cost.
long long ropewayCost(int n, const vector<int>& a, const vector<int>& b) {
    const long long INF = LLONG_MAX / 4;
    vector<pair<int, int>> order(n);
    for (int i = 0; i < n; i++) order[i] = {a[i] - b[i], i}, parentOf[i] = i;
    sort(order.begin(), order.end());
    vector<int> comp(n), mate(n);
    vector<long long> cost(n);
    long long total = 0;
    int left = n - 1;
    while (left > 0) {
        for (int i = 0; i < n; i++) comp[i] = root(i), cost[i] = INF;
        for (int side = 0; side < 1; side++) {
            const vector<int>& gain = side ? a : b;
            const vector<int>& own = side ? b : a;
            long long v1 = INF, v2 = INF;
            int i1 = 0, i2 = 0, g1 = -1;
            for (int k = 0; k < n; k++) {
                int i = order[side ? n - 1 - k : k].second, g = comp[i];
                long long x = gain[i];
                if (x < v1) {
                    if (g != g1) v2 = v1, i2 = i1;
                    v1 = x, i1 = i, g1 = g;
                } else if (x < v2 && g != g1)
                    v2 = x, i2 = i;
                long long value = (g != g1 ? v1 : v2) + own[i];
                if (value < cost[g]) cost[g] = value, mate[g] = g != g1 ? i1 : i2;
            }
        }
        for (int g = 0; g < n; g++)
            if (comp[g] == g) {
                int x = root(g), y = root(mate[g]);
                if (x != y && cost[g] < INF) {
                    parentOf[x] = y;
                    total += cost[g];  // viz: join
                    left--;
                }
            }
        bool any = false;
        for (int g = 0; g < n; g++) any = any || (comp[g] == g && root(g) != comp[g]);
        if (!any) break;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int& t : a) cin >> t;
    for (int& t : b) cin >> t;
    cout << ropewayCost(n, a, b) << '\n';
    return 0;
}
