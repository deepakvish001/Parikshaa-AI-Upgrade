#include <bits/stdc++.h>
using namespace std;

int common(int x, int y) {
    while (y) { int t = x % y; x = y; y = t; }
    return x;
}

pair<int, int> bestScoop(const vector<int>& a) {
    int n = a.size();
    vector<int> suffix(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) suffix[i] = common(suffix[i + 1], a[i]);
    int left = 0, bestG = 0, bestCost = 0;
    for (int i = 0; i < n; i++) {
        int g = common(left, suffix[i + 1]);
        int down = a[i] - a[i] % g;
        int cost = 1000000000;
        if (down >= 1) cost = a[i] - down;
        if ((long long)down + g <= 1000000000LL) cost = min(cost, down + g - a[i]);
        if (g > bestG || (g == bestG && cost < bestCost)) { // viz: pot
            bestG = g;
            bestCost = cost;
        }
        left = common(left, a[i]);
    }
    return {bestG, bestCost};
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    pair<int, int> r = bestScoop(a);
    cout << r.first << " " << r.second << "\n";
}
