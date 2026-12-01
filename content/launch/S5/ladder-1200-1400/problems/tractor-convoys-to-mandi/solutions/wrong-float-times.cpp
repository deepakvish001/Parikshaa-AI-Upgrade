#include <bits/stdc++.h>
using namespace std;

// Wrong: compares arrival times as doubles. Two different times like 538888943 / 239506197 and
// 538888934 / 239506193 differ by about 10^-17, less than a double can tell apart, so the
// tractor behind is wrongly counted as catching the one in front.
int main() {
    int n;
    long long D;
    cin >> n >> D;
    vector<pair<long long, long long>> t(n);
    for (auto& x : t) cin >> x.first >> x.second;
    sort(t.begin(), t.end());
    vector<pair<double, int>> st;
    for (auto [p, v] : t) {
        double tm = (double)(D - p) / v;
        int size = 1;
        while (!st.empty() && st.back().first <= tm) {
            size += st.back().second;
            st.pop_back();
        }
        st.push_back({tm, size});
    }
    cout << st.size() << "\n";
    for (int i = (int)st.size() - 1; i >= 0; i--) cout << st[i].second << (i ? " " : "\n");
    return 0;
}
