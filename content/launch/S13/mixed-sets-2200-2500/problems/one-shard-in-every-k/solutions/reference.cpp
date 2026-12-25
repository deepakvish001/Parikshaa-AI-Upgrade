#include <bits/stdc++.h>
using namespace std;

long long commonKinds(int n, int k, const vector<int>& a) {
    vector<vector<int>> places(n + 1);
    for (int i = 1; i <= n; i++) places[a[i - 1]].push_back(i);
    vector<int> seen(n * k + 2, 0);  // seen[n + v]: how many earlier prefix sums are v
    long long total = 0;
    for (int kind = 1; kind <= n; kind++) {
        const vector<int>& spots = places[kind];
        int m = spots.size();
        vector<int> left(m), right(m);
        for (int t = 0, reach = 0; t < m; t++) right[t] = reach = max(spots[t], reach + 1) + k - 1;
        for (int t = m - 1, reach = n + 1; t >= 0; t--) {
            reach = min(spots[t], reach - 1) - (k - 1);
            left[t] = reach - 1;
        }
        for (int t = 0; t < m;) {
            int lo = max(1, left[t]), hi = right[t];
            for (t++; t < m && left[t] <= hi; t++) hi = right[t];
            hi = min(hi, n);
            int at = n, low = n, high = n;
            long long below = 1, part = 0;  // below: earlier sums that are not larger than this one
            seen[at] = 1;
            for (int i = lo; i <= hi; i++) {
                if (a[i - 1] == kind) {
                    for (int step = 1; step < k; step++) below += seen[++at];
                    high = max(high, at);
                } else {
                    below -= seen[at--];
                    low = min(low, at);
                }
                part += below;
                seen[at]++;
                below++;
            }
            fill(seen.begin() + low, seen.begin() + high + 1, 0);
            total += part;  // viz: stretch
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << commonKinds(n, k, a) << '\n';
    return 0;
}
