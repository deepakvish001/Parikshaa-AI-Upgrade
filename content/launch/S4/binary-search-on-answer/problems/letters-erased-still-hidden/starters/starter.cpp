#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, p;
    int r;
    cin >> s >> p >> r;
    vector<int> e(r);   // e[t]: the position (1-based) erased by wipe t + 1
    for (auto& x : e) cin >> x;
    // TODO: print the largest k such that p can still be read after the first k wipes, or -1
    cout << 0 << '\n';
    return 0;
}
