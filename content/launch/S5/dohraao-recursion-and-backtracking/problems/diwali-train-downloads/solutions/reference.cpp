#include <bits/stdc++.h>
using namespace std;

int n;
long long cap, need;
vector<long long> s, f;

int countSets(int i, long long size, long long fun) {
    // Prune: sizes are positive, so a set that is already too big only gets bigger.
    if (size > cap) {
        return 0;  // viz: cut
    }
    // Base case: every episode has been decided (picked or skipped).
    if (i == n) {
        int ok = fun >= need ? 1 : 0;  // viz: leaf
        return ok;
    }
    // Pick episode i, then skip it. The two branches together cover every set.
    // size is long long: four episodes of 10^9 bytes already pass 2^31.
    int pick = countSets(i + 1, size + s[i], fun + f[i]);
    int skip = countSets(i + 1, size, fun);
    int total = pick + skip;  // viz: combine
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> cap >> need;
    s.assign(n, 0);
    f.assign(n, 0);
    for (auto& x : s) cin >> x;
    for (auto& x : f) cin >> x;
    cout << countSets(0, 0, 0) << '\n';
    return 0;
}
