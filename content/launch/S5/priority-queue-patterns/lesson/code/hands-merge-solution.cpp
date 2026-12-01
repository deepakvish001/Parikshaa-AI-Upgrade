#include <bits/stdc++.h>
using namespace std;

// Merge k sorted lists into one sorted list.
// Use a min-heap of (value, list, index) with greater<>: O(N log k).
vector<int> mergeK(const vector<vector<int>>& lists) {
    vector<int> res;
    priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<>> pq;
    for (int i = 0; i < (int)lists.size(); i++)
        if (!lists[i].empty()) pq.push({lists[i][0], i, 0});
    while (!pq.empty()) {
        auto [v, li, idx] = pq.top();
        pq.pop();
        res.push_back(v);
        if (idx + 1 < (int)lists[li].size()) pq.push({lists[li][idx + 1], li, idx + 1});
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<vector<int>> lists(k);
    for (auto& l : lists) {
        int m;
        cin >> m;
        l.resize(m);
        for (int& x : l) cin >> x;
    }
    vector<int> res = mergeK(lists);
    for (size_t i = 0; i < res.size(); i++) cout << (i ? " " : "") << res[i];
    cout << "\n";
}
