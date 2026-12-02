#include <bits/stdc++.h>
using namespace std;

// Correct but slow: for every start group, walks forward until the window holds m readings,
// then scans the whole window again for its largest and smallest reading. About g * g steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int g;
    long long k;
    cin >> g >> k;
    vector<pair<long long, long long>> gr(g);
    long long total = 0;
    for (auto& [x, c] : gr) {
        cin >> x >> c;
        total += c;
    }
    sort(gr.begin(), gr.end());
    long long m = total - k, best = LLONG_MAX;
    for (int i = 0; i < g; i++) {
        long long got = 0;
        int j = i;
        while (j < g && got < m) got += gr[j++].second;
        if (got < m) continue;
        long long lo = LLONG_MAX, hi = LLONG_MIN;
        for (int t = i; t < j; t++) {
            lo = min(lo, gr[t].first);
            hi = max(hi, gr[t].first);
        }
        best = min(best, hi - lo);
    }
    cout << best << "\n";
    return 0;
}
