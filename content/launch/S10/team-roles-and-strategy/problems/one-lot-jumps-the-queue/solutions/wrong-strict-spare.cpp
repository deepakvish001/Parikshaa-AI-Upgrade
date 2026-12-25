#include <bits/stdc++.h>
using namespace std;

// d[i], c[i]: scale minutes and cut-off of lot i+1. Return {on-time count, moved lot or 0}.
pair<int, int> jumpQueue(const vector<int>& d, const vector<int>& c) {
    int n = d.size();
    const int top = 10001;
    vector<int> tree(top + 1, 0);
    vector<long long> spare(n);
    long long clock = 0;
    int later = 0;
    for (int i = 0; i < n; i++) {
        clock += d[i];
        spare[i] = c[i] - clock;
        if (spare[i] >= 0) later++;
    }
    int best = later, lot = 0, earlier = 0;
    for (int j = 0; j < n; j++) {
        if (spare[j] >= 0) later--;
        int below = 0;
        for (int at = std::min(d[j] + 1, top); at > 0; at &= at - 1) below += tree[at];
        int fits = earlier - below;  // viz: ahead
        int got = later + fits + (d[j] <= c[j] ? 1 : 0);  // viz: total
        if (got > best) { best = got; lot = j + 1; }
        if (spare[j] >= 0) {
            earlier++;
            for (int at = (int)std::min<long long>(spare[j], top - 1) + 1; at <= top; at += at & -at) tree[at]++;
        }
    }
    return {best, lot};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n), c(n);
    for (int& x : d) cin >> x;
    for (int& x : c) cin >> x;
    auto [good, lot] = jumpQueue(d, c);
    cout << good << ' ' << lot << '\n';
    return 0;
}
