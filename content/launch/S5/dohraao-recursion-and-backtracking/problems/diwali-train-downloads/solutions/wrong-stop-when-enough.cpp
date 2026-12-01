#include <bits/stdc++.h>
using namespace std;

int n;
long long cap, need;
vector<long long> s, f;

// Wrong "prune": as soon as the fun is enough, it counts 1 and returns.
// But every way to add more episodes (that still fit) is a different set,
// so all those bigger sets are lost.
int countSets(int i, long long size, long long fun) {
    if (size > cap) return 0;
    if (fun >= need) return 1;
    if (i == n) return 0;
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
