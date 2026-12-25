#include <bits/stdc++.h>
using namespace std;

// Return {largest OR, number of non-empty squads that reach it}.
pair<int, int> maxOrCount(int n, const vector<int>& a) {
    vector<int> ways(1 << 17, 0);
    ways[0] = 1;
    int top = 0;
    for (int x : a) {
        top |= x;
        for (int v = (1 << 17) - 1; v >= 0; v--)
            if (ways[v]) ways[v | x] += ways[v];  // viz: add
    }
    return {top, ways[top] - (top == 0 ? 1 : 0)};
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [top, total] = maxOrCount(n, a);
    cout << top << ' ' << total << '\n';
    return 0;
}
