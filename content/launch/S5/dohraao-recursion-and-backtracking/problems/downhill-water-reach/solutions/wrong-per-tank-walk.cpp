#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): a separate downhill walk from every tank, with nothing remembered between walks.
// On a chain 1 - 2 - ... - n that is n + (n - 1) + ... + 1 = 5 * 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1);
    vector<vector<int>> children(n + 1);
    for (int v = 1; v <= n; v++) {
        cin >> parent[v];
        if (parent[v]) children[parent[v]].push_back(v);
    }
    long long best = 0, total = 0;
    vector<int> stack;
    for (int s = 1; s <= n; s++) {
        long long count = 0;
        stack.assign(1, s);
        while (!stack.empty()) {
            int v = stack.back();
            stack.pop_back();
            count++;
            for (int c : children[v])
                if (c > v) stack.push_back(c);
        }
        best = max(best, count);
        total += count;
    }
    cout << best << ' ' << total << '\n';
    return 0;
}
