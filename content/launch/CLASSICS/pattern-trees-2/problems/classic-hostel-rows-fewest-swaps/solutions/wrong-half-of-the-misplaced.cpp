#include <bits/stdc++.h>
using namespace std;

// roll[i], left[i] and right[i] belong to student i; 0 means no junior. Return the fewest swaps.
int fewestSwaps(int n, const vector<int>& roll, const vector<int>& left, const vector<int>& right) {
    int swaps = 0;
    vector<int> level = {1};
    while (!level.empty()) {
        int k = level.size();
        vector<pair<int, int>> order(k);
        for (int i = 0; i < k; i++) order[i] = {roll[level[i]], i};
        sort(order.begin(), order.end());
        int wrongPlace = 0;
        for (int i = 0; i < k; i++) wrongPlace += order[i].second != i;
        swaps += wrongPlace / 2;
        vector<bool> seen(k, true);
        for (int start = 0; start < k; start++) {
            if (seen[start]) continue;
            int at = start, length = 0;
            while (!seen[at]) {
                seen[at] = true;
                at = order[at].second;
                length++;
            }
            swaps += length - 1;  // viz: cycle
        }
        vector<int> below;
        for (int v : level) {
            if (left[v]) below.push_back(left[v]);
            if (right[v]) below.push_back(right[v]);
        }
        level = below;
    }
    return swaps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> roll(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> roll[i];
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    cout << fewestSwaps(n, roll, left, right) << '\n';
    return 0;
}
