#include <bits/stdc++.h>
using namespace std;

// Correct but slow: the same greedy done literally. Again and again it scans the row for the
// weakest team, pays its strength times its weaker neighbour, and erases it from the vector. Each
// round is a scan and an erase: about n^2 / 2 = 5 * 10^9 steps for n = 100000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    long long total = 0;
    while (a.size() > 1) {
        size_t best = 0;
        for (size_t i = 1; i < a.size(); i++)
            if (a[i] < a[best]) best = i;
        long long nb = LLONG_MAX;
        if (best > 0) nb = min(nb, a[best - 1]);
        if (best + 1 < a.size()) nb = min(nb, a[best + 1]);
        total += a[best] * nb;
        a.erase(a.begin() + best);
    }
    cout << total << "\n";
    return 0;
}
