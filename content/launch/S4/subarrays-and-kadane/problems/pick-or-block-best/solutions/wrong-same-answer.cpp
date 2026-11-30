#include <bits/stdc++.h>
using namespace std;

// Mistake: treats a block of rounds in a row like any pick of rounds, so it prints the pick
// answer for both questions. A block cannot skip the losing rounds in between.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n);
    for (auto& x : v) cin >> x;
    long long posSum = 0, top = v[0];
    for (long long x : v) {
        if (x > 0) posSum += x;
        top = max(top, x);
    }
    long long pick = top > 0 ? posSum : top;
    cout << pick << " " << pick << "\n";
    return 0;
}
