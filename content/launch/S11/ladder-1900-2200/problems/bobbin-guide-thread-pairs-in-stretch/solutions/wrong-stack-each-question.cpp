#include <bits/stdc++.h>
using namespace std;

// h[1..n] are the heights, queries holds {l, r}. Return one count a query.
vector<int> guidePairs(int n, const vector<int>& h, const vector<pair<int, int>>& queries) {
    vector<vector<int>> ends(n + 1);
    vector<int> st;
    for (int j = 1; j <= n; j++) {
        while (!st.empty() && h[st.back()] < h[j]) {
            ends[st.back()].push_back(j);
            st.pop_back();
        }
        if (!st.empty()) {
            ends[st.back()].push_back(j);
            if (h[st.back()] == h[j]) st.pop_back();
        }
        st.push_back(j);
    }
    vector<int> tree(n + 1, 0), by(queries.size()), answer(queries.size());
    for (size_t k = 0; k < queries.size(); k++) {
        vector<int> s;
        int total = 0;
        for (int j = queries[k].first; j <= queries[k].second; j++) {
            while (!s.empty() && h[s.back()] < h[j]) {
                s.pop_back();
                total++;
            }
            if (!s.empty()) {
                total++;
                if (h[s.back()] == h[j]) s.pop_back();
            }
            s.push_back(j);
        }
        answer[k] = total;
    }
    return answer;
    iota(by.begin(), by.end(), 0);
    sort(by.begin(), by.end(), [&](int a, int b) { return queries[a].first > queries[b].first; });
    int nextLeft = n;
    for (int k : by) {
        auto [l, r] = queries[k];
        while (nextLeft >= l) {
            for (int j : ends[nextLeft])
                for (; j <= n; j += j & -j) tree[j]++;
            nextLeft--;  // viz: add
        }
        int total = 0;
        for (; r > 0; r &= r - 1) total += tree[r];
        answer[k] = total;  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> h(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> h[i];
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int a : guidePairs(n, h, queries)) cout << a << '\n';
    return 0;
}
