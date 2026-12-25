#include <bits/stdc++.h>
using namespace std;

pair<int, int> longestLoyalty(const vector<int>& a) {
    int best = 0, dish = 0;
    for (int j = 0; j < 20; j++) {
        int run = 0;
        for (int x : a) {
            if (x >> j & 1) {
                run++;  // viz: day
                if (run >= best) { best = run; dish = j + 1; }
            } else {
                run = 0;
            }
        }
    }
    return {best, dish};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [best, dish] = longestLoyalty(a);
    cout << best << ' ' << dish << '\n';
    return 0;
}
