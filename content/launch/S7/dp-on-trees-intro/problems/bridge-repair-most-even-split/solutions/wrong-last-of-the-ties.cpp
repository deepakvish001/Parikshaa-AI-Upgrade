#include <bits/stdc++.h>
using namespace std;

// parent[i] for i = 2..n, people[i] for i = 1..n. Return {bridge, gap}.
pair<int, long long> evenBridge(int n, const vector<int>& parent, const vector<int>& people) {
    vector<long long> total(people.begin(), people.end());
    for (int v = n; v >= 2; v--) {
        total[parent[v]] += total[v];  // viz: add
    }
    int best = 0;
    long long gap = LLONG_MAX;
    for (int v = 2; v <= n; v++) {
        long long d = llabs(total[1] - 2 * total[v]);
        if (d <= gap) {
            gap = d;
            best = v;
        }
    }
    return {best, gap};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> people(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> people[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    auto [bridge, gap] = evenBridge(n, parent, people);
    cout << bridge << ' ' << gap << '\n';
    return 0;
}
