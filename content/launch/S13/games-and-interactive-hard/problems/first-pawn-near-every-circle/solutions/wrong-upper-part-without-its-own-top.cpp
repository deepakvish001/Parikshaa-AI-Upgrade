#include <bits/stdc++.h>
using namespace std;

const int FULL = 0, SHORT_ = 1, BROKEN = 2;

int state(int shortParts, int brokenParts) {
    if (brokenParts > 0 || shortParts > 1) return BROKEN;
    return shortParts == 1 ? FULL : SHORT_;
}

// parent[i] is the circle joined to circle i with a smaller number, for i = 2..n.
int firstCircles(int n, const vector<int>& parent) {
    vector<int> shorts(n + 1, 0), broken(n + 1, 0), down(n + 1, 0);
    for (int v = n; v > 1; v--) {
        down[v] = state(shorts[v], broken[v]);
        shorts[parent[v]] += down[v] == SHORT_;
        broken[parent[v]] += down[v] == BROKEN;
    }
    const vector<int> below = shorts, belowBroken = broken;
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        int up = state(below[p] - (down[v] == SHORT_), belowBroken[p] - (down[v] == BROKEN));
        shorts[v] += up == SHORT_;
        broken[v] += up == BROKEN;  // viz: up
    }
    int total = 0;
    for (int v = 1; v <= n; v++) total += broken[v] == 0;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << firstCircles(n, parent) << '\n';
    return 0;
}
