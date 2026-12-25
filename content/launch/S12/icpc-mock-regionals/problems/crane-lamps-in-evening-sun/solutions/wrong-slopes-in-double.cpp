#include <bits/stdc++.h>
using namespace std;

// x, h: the cranes from west to east. p[k], d[k]: moment k. Return the counts.
vector<int> sunlitLamps(const vector<long long>& x, const vector<long long>& h, const vector<long long>& p, const vector<long long>& d) {
    vector<int> st;
    vector<pair<long long, long long>> limits;
    int always = 0;
    for (int j = 0; j < (int)x.size(); j++) {
        while (st.size() >= 2) {
            int a = st[st.size() - 2], b = st.back();
            if ((h[a] - h[j]) * (x[j] - x[b]) < (h[b] - h[j]) * (x[j] - x[a])) break;
            st.pop_back();
        }
        long long rise = -1, run = 1;
        if (!st.empty()) {
            rise = h[st.back()] - h[j];
            run = x[j] - x[st.back()];
        }
        if (rise < 0) always++;
        else limits.push_back({rise, run});
        st.push_back(j);  // viz: add
    }
    sort(limits.begin(), limits.end(), [](const pair<long long, long long>& s, const pair<long long, long long>& t) {
        return s.first * t.second < t.first * s.second;
    });
    vector<int> counts;
    for (size_t k = 0; k < p.size(); k++) {
        int low = 0, high = limits.size();
        while (low < high) {
            int mid = (low + high) / 2;
            if ((double)limits[mid].first / limits[mid].second < (double)p[k] / d[k]) low = mid + 1;
            else high = mid;
        }
        counts.push_back(always + low);
    }
    return counts;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> x(n), h(n), p(q), d(q);
    for (int i = 0; i < n; i++) cin >> x[i] >> h[i];
    for (int k = 0; k < q; k++) cin >> p[k] >> d[k];
    for (int c : sunlitLamps(x, h, p, d)) cout << c << ' ';
    cout << '\n';
    return 0;
}
