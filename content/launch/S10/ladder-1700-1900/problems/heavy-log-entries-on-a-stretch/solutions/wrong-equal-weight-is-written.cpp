#include <bits/stdc++.h>
using namespace std;

vector<int> heavyLog(const vector<int>& flight, const vector<int>& weight, const vector<pair<int, int>>& queries) {
    int n = flight.size(), q = queries.size();
    vector<vector<int>> stacks(n + 1), ending(n + 1);
    for (int k = 0; k < q; k++) ending[queries[k].second].push_back(k);
    vector<int> answer(q), tree(n + 1, 0);
    int marks = 0;
    for (int i = 1; i <= n; i++) {
        vector<int>& st = stacks[flight[i - 1]];
        while (!st.empty() && weight[st.back() - 1] <= weight[i - 1]) st.pop_back();
        int block = st.empty() ? 0 : st.back();  // viz: bag
        st.push_back(i);
        if (block > 0) {
            marks++;
            for (int at = block; at <= n; at += at & -at) tree[at]++;
        }
        for (int k : ending[i]) {
            int l = queries[k].first, before = 0;
            for (int at = l - 1; at > 0; at &= at - 1) before += tree[at];
            answer[k] = i - l + 1 - (marks - before);
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> flight(n), weight(n);
    for (int& x : flight) cin >> x;
    for (int& x : weight) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int x : heavyLog(flight, weight, queries)) cout << x << '\n';
    return 0;
}
