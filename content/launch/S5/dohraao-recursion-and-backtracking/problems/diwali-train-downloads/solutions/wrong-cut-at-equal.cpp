#include <bits/stdc++.h>
using namespace std;

int n;
long long cap, need;
vector<long long> s, f;

// Wrong: the prune uses size >= cap, so a set that fills the data pack exactly
// (size == cap) is cut, although it fits.
int countSets(int i, long long size, long long fun) {
    if (size >= cap) return 0;
    if (i == n) return fun >= need ? 1 : 0;
    return countSets(i + 1, size + s[i], fun + f[i]) + countSets(i + 1, size, fun);
}

int main() {
    cin >> n >> cap >> need;
    s.assign(n, 0);
    f.assign(n, 0);
    for (auto& x : s) cin >> x;
    for (auto& x : f) cin >> x;
    cout << countSets(0, 0, 0) << '\n';
    return 0;
}
