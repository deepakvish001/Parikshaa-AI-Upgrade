#include <bits/stdc++.h>
using namespace std;

// parent[i] is the bag around bag i (i >= 2); weight[i] for i = 1..n.
int heavyBags(int n, int limit, const vector<int>& parent, const vector<int>& weight) {
    vector<int> total = weight;
    int heavy = 0;
    for (int bag = n; bag >= 2; bag--) {
        total[parent[bag]] += total[bag];  // viz: add
    }
    for (int bag = 1; bag <= n; bag++)
        if (total[bag] >= limit) heavy++;
    return heavy;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, limit;
    cin >> n >> limit;
    vector<int> weight(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> weight[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << heavyBags(n, limit, parent, weight) << '\n';
    return 0;
}
