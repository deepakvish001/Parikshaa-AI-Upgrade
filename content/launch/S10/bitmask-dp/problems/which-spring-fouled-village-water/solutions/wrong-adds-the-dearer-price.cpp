#include <bits/stdc++.h>
using namespace std;

struct Test {
    int a, b, mask;
};

// Return the smallest sure cost, or -1.
int cheapestSearch(int n, const vector<Test>& tests) {
    const int far = 1000000000;
    vector<int> cost(1 << n, far);
    for (int left = 1; left < (1 << n); left++) {
        int best = (left & (left - 1)) == 0 ? 0 : far;
        if (best != 0) {
            for (const Test& t : tests) {
                int yes = left & t.mask;
                if (yes == 0 || yes == left) continue;
                int value = max(t.a, t.b) + max(cost[yes], cost[left ^ yes]);
                best = min(best, value);
            }
        }
        cost[left] = best;  // viz: keep
    }
    return cost.back() >= far ? -1 : cost.back();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Test> tests(m);
    for (auto& t : tests) {
        string s;
        cin >> t.a >> t.b >> s;
        t.mask = 0;
        for (int i = 0; i < n; i++)
            if (s[i] == '1') t.mask |= 1 << i;
    }
    cout << cheapestSearch(n, tests) << '\n';
    return 0;
}
