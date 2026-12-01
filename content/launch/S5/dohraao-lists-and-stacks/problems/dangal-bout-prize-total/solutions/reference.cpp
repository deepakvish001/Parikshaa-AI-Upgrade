#include <bits/stdc++.h>
using namespace std;

long long minPrize(const vector<int>& s) {
    // The stack keeps the wrestlers that still wait for a stronger neighbour on the right.
    // From bottom to top their strengths go strictly down.
    vector<int> stk;
    long long total = 0;  // up to (n - 1) * 10^6, about 10^11: needs 64 bits
    for (int x : s) {
        // Every waiting wrestler that is not stronger than x can lose now.
        while (!stk.empty() && stk.back() <= x) {
            stk.pop_back();
            // The popped wrestler loses to the weaker of its two stronger neighbours.
            int cost = stk.empty() ? x : std::min(stk.back(), x);
            total += cost;  // viz: lose
        }
        stk.push_back(x);  // viz: wait
    }
    // Nobody stronger comes from the right any more: each top loses to the one below it.
    while (stk.size() > 1) {
        stk.pop_back();
        int cost = stk.back();
        total += cost;  // viz: tail
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (int i = 0; i < n; i++) cin >> s[i];
    cout << minPrize(s) << '\n';
    return 0;
}
