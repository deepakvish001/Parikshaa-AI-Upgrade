#include <bits/stdc++.h>
using namespace std;

int closestAges(int n, const vector<int>& parent, const vector<int>& age) {
    vector<int> gen(n + 1, 0), order;
    for (int i = 2; i <= n; i++) gen[i] = gen[parent[i]] + 1;
    for (int i = 1; i <= n; i++) order.push_back(i);
    sort(order.begin(), order.end(), [&](int x, int y) {
        return gen[x] != gen[y] ? gen[x] < gen[y] : x < y;
    });
    int best = -1;
    for (int at = 1; at < n; at++) {
        int a = order[at - 1], b = order[at];
        bool usable = gen[a] == gen[b] && parent[a] != parent[b];  // viz: look
        if (usable && (best < 0 || abs(age[b] - age[a]) < best)) best = abs(age[b] - age[a]);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> age(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> age[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << closestAges(n, parent, age) << '\n';
    return 0;
}
