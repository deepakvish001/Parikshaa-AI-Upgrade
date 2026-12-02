#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long best = 0;
    int best_c = 0;
    // TODO: find the most read tag (the smallest one on a tie) and its count
    cout << best << ' ' << best_c << '\n';
    return 0;
}
