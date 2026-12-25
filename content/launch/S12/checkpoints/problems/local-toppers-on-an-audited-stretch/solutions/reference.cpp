#include <bits/stdc++.h>
using namespace std;

// queries holds pairs {l, r}, 1-based. Return the number of local toppers of each.
vector<int> localToppers(int d, const vector<int>& votes, const vector<pair<int, int>>& queries) {
    int n = votes.size();
    vector<int> low(n + 1, 0), high(n + 1, n + 1), st;
    for (int i = 1; i <= n; i++) {
        while (!st.empty() && votes[st.back() - 1] < votes[i - 1]) st.pop_back();
        if (!st.empty() && i - st.back() <= d) low[i] = st.back();
        st.push_back(i);
    }
    st.clear();
    for (int i = n; i >= 1; i--) {
        while (!st.empty() && votes[st.back() - 1] < votes[i - 1]) st.pop_back();
        if (!st.empty() && st.back() - i <= d) high[i] = st.back();
        st.push_back(i);
    }
    vector<vector<pair<int, int>>> events(n + 2), asked(n + 1);
    for (int i = 1; i <= n; i++) {
        events[low[i] + 1].push_back({i, 1});  // viz: box
        events[i + 1].push_back({i, -1});
    }
    for (int k = 0; k < (int)queries.size(); k++) asked[queries[k].first].push_back({queries[k].second, k});
    vector<int> tree(n + 2, 0);
    auto add = [&](int at, int amount) {
        for (; at <= n; at += at & -at) tree[at] += amount;
    };
    vector<int> answer(queries.size(), 0);
    for (int l = 1; l <= n; l++) {
        for (auto [i, sign] : events[l]) {
            add(i, sign);
            add(high[i], -sign);
        }
        for (auto [r, k] : asked[l]) {
            int total = 0;
            for (int at = r; at > 0; at &= at - 1) total += tree[at];
            answer[k] = total;  // viz: ask
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, d;
    cin >> n >> q >> d;
    vector<int> votes(n);
    for (int& v : votes) cin >> v;
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int count : localToppers(d, votes, queries)) cout << count << '\n';
    return 0;
}
