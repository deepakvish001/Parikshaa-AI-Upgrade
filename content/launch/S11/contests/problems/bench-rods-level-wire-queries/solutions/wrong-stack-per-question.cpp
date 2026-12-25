#include <bits/stdc++.h>
using namespace std;

// Return {number of wires, sum of lengths} for each question.
vector<pair<long long, long long>> wireQueries(const vector<int>& h, const vector<pair<int, int>>& asks) {
    int n = h.size(), size = 1;
    while (size < n) size *= 2;
    vector<vector<int>> lefts(2 * size);
    vector<vector<long long>> sums(2 * size);
    vector<vector<pair<int, int>>> node(2 * size);
    vector<int> st;
    for (int j = 0; j < n; j++) {
        auto& here = node[size + j];
        while (!st.empty() && h[st.back()] < h[j]) {
            here.push_back({st.back(), j - st.back()});
            st.pop_back();
        }
        if (!st.empty()) {
            here.push_back({st.back(), j - st.back()});
            if (h[st.back()] == h[j]) st.pop_back();
        }
        reverse(here.begin(), here.end());
        st.push_back(j);  // viz: push
    }
    for (int v = 2 * size - 1; v > 0; v--) {
        if (v < size) {
            node[v].resize(node[2 * v].size() + node[2 * v + 1].size());
            merge(node[2 * v].begin(), node[2 * v].end(), node[2 * v + 1].begin(), node[2 * v + 1].end(), node[v].begin());
        }
        sums[v].push_back(0);
        for (auto& p : node[v]) {
            lefts[v].push_back(p.first);
            sums[v].push_back(sums[v].back() + p.second);
        }
    }
    vector<pair<long long, long long>> result;
    long long last = 0;
    for (auto [x, y] : asks) {
        int l = (x + last) % n, r = (y + last) % n;
        if (l > r) swap(l, r);
        long long wires = 0, total = 0;
        vector<int> s;
        for (int j = l; j <= r; j++) {
            while (!s.empty() && h[s.back()] < h[j]) {
                wires++;
                total += j - s.back();
                s.pop_back();
            }
            if (!s.empty()) {
                wires++;
                total += j - s.back();
                if (h[s.back()] == h[j]) s.pop_back();
            }
            s.push_back(j);
        }
        result.push_back({wires, total});
        last = total;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> h(n);
    for (int& v : h) cin >> v;
    vector<pair<int, int>> asks(q);
    for (auto& a : asks) cin >> a.first >> a.second;
    for (auto [wires, total] : wireQueries(h, asks)) cout << wires << ' ' << total << '\n';
    return 0;
}
