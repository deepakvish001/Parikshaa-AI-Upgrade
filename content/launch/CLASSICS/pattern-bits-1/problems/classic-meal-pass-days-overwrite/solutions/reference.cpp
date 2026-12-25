#include <bits/stdc++.h>
using namespace std;

// Return the old pass with bits i..j replaced by plan.
long long putDays(long long old, long long plan, int i, int j) {
    long long mask = ((1LL << (j - i + 1)) - 1) << i;  // viz: mask
    long long kept = old & ~mask;  // viz: clear
    return kept | (plan << i);  // viz: write
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long old, plan;
        int i, j;
        cin >> old >> plan >> i >> j;
        cout << putDays(old, plan, i, j) << '\n';
    }
    return 0;
}
