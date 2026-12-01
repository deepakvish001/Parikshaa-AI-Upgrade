#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): plain pick / not-pick over all n items. It is correct, but for
// n = 36 it makes 2^37 - 1 (about 1.4 * 10^11) calls, far beyond the time limit.
long long best = 0;

void search(const vector<long long>& w, int i, long long s, long long W) {
    if (i == (int)w.size()) {
        if (s <= W && s > best) best = s;
        return;
    }
    search(w, i + 1, s + w[i], W);
    search(w, i + 1, s, W);
}

int main() {
    int n;
    long long W;
    cin >> n >> W;
    vector<long long> w(n);
    for (long long& x : w) cin >> x;
    search(w, 0, 0, W);
    cout << best << '\n';
    return 0;
}
