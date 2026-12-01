#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): one tree over all n weights, three branches each: 3^24 = 2.8 * 10^11 leaves.
int n;
long long x;
vector<long long> w;

long long countFrom(int i, long long s) {
    if (i == n) return s == x ? 1 : 0;
    return countFrom(i + 1, s + w[i]) + countFrom(i + 1, s - w[i]) + countFrom(i + 1, s);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> x;
    w.resize(n);
    for (auto& v : w) cin >> v;
    cout << countFrom(0, 0) << '\n';
    return 0;
}
