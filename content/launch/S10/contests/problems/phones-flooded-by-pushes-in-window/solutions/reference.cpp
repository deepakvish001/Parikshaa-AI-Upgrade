#include <bits/stdc++.h>
using namespace std;

vector<int> floodedPhones(int n, int k, int d, const vector<int>& times, const vector<int>& phones, const vector<pair<int, int>>& queries) {
    vector<int> tree(n + 1, 0), answer(queries.size(), 0);
    auto add = [&](int i, int v) {
        for (; i <= n; i += i & -i) tree[i] += v;
    };
    vector<vector<pair<int, int>>> ends(n + 1);
    for (int j = 0; j < (int)queries.size(); j++) ends[queries[j].second].push_back({queries[j].first, j});
    unordered_map<int, vector<int>> where;
    unordered_map<int, int> mark;
    int marked = 0;
    for (int r = 1; r <= n; r++) {
        int phone = phones[r - 1];
        vector<int>& mine = where[phone];
        mine.push_back(r);
        if ((int)mine.size() >= k) {
            int start = mine[mine.size() - k];
            if (times[r - 1] - times[start - 1] <= d) {  // viz: push
                if (mark.count(phone)) add(mark[phone], -1);
                else marked++;
                mark[phone] = start;
                add(start, 1);
            }
        }
        for (auto& e : ends[r]) {
            int below = 0;
            for (int i = e.first - 1; i > 0; i &= i - 1) below += tree[i];
            answer[e.second] = marked - below;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, k, d;
    cin >> n >> q >> k >> d;
    vector<int> times(n), phones(n);
    for (int i = 0; i < n; i++) cin >> times[i] >> phones[i];
    vector<pair<int, int>> queries(q);
    for (auto& e : queries) cin >> e.first >> e.second;
    for (int v : floodedPhones(n, k, d, times, phones, queries)) cout << v << '\n';
    return 0;
}
