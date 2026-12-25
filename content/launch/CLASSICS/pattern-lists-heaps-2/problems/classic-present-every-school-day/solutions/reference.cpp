#include <bits/stdc++.h>
using namespace std;

// Each list is sorted and may repeat values. Return the values present in all of them.
vector<int> commonValues(const vector<vector<int>>& lists) {
    vector<int> result;
    for (const auto& row : lists) {
        if (row.empty()) return result;
    }
    int k = lists.size();
    vector<size_t> pos(k, 0);
    int target = lists[0][0], agree = 0, i = 0;
    while (true) {
        const vector<int>& row = lists[i];
        size_t p = pos[i];
        while (p < row.size() && row[p] < target) p++;
        pos[i] = p;
        if (p == row.size()) return result;
        int value = row[p];  // viz: look
        if (value == target) {
            agree++;
        } else {
            target = value;
            agree = 1;
        }
        if (agree == k) {
            result.push_back(target);  // viz: found
            target++;
            agree = 0;
        }
        i = (i + 1) % k;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<vector<int>> lists(k);
    for (auto& row : lists) {
        int m;
        cin >> m;
        row.resize(m);
        for (int& x : row) cin >> x;
    }
    vector<int> result = commonValues(lists);
    cout << result.size() << '\n';
    for (int x : result) cout << x << ' ';
    cout << '\n';
    return 0;
}
