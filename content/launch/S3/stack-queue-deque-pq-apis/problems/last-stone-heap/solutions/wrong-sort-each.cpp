#include <bits/stdc++.h>
using namespace std;

// Bug (speed): no heap. Before every smash it sorts the whole vector to find the 2 heaviest
// blocks. Each answer is right, but up to n - 1 sorts of up to n values: about
// 10^5 * 10^5 * 17 steps when n = 10^5.
int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<long long> w(n);
    for (auto& x : w) scanf("%lld", &x);
    long long smashes = 0;
    while (w.size() >= 2) {
        sort(w.begin(), w.end());
        long long x = w.back();
        w.pop_back();
        long long y = w.back();
        w.pop_back();
        smashes++;
        if (x != y) w.push_back(x - y);
    }
    printf("%lld %lld\n", w.empty() ? 0LL : w[0], smashes);
    return 0;
}
