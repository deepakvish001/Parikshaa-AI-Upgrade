#include <bits/stdc++.h>
using namespace std;

// Merge k sorted lists into one sorted list.
// Use a min-heap of (value, list, index) with greater<>: O(N log k).
vector<int> mergeK(const vector<vector<int>>& lists) {
    vector<int> res;
    // TODO: your code here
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
