#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> pts(n);   // (x, y) of each peg
    for (auto& p : pts) cin >> p.first >> p.second;
    // TODO: count the plots: rectangles with sides along the axes, area > 0,
    // and a peg at each of the 4 corners
    cout << 0 << '\n';
    return 0;
}
