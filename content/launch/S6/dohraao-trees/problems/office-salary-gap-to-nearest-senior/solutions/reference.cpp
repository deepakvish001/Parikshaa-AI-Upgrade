#include <bits/stdc++.h>
using namespace std;

long long totalGap(int n, const vector<int>& parent, const vector<int>& salary) {
    vector<vector<int>> children(n + 1);
    for (int i = 2; i <= n; i++) children[parent[i]].push_back(i);
    multiset<long long> seen;
    long long total = 0;
    vector<int> stack = {1};
    while (!stack.empty()) {
        int node = stack.back();
        stack.pop_back();
        if (node < 0) {
            seen.erase(seen.find(salary[-node]));
            continue;
        }
        long long mine = salary[node];
        if (!seen.empty()) {
            long long best = LLONG_MAX;
            auto it = seen.lower_bound(mine);
            if (it != seen.end()) best = *it - mine;
            if (it != seen.begin()) best = min(best, mine - *prev(it));
            total += best;  // viz: gap
        }
        seen.insert(mine);
        stack.push_back(-node);
        for (int c : children[node]) stack.push_back(c);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> salary(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> salary[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << totalGap(n, parent, salary) << '\n';
    return 0;
}
