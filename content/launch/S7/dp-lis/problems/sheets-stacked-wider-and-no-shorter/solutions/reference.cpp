#include <bits/stdc++.h>
using namespace std;

// The largest number of boards in one stack.
int tallestStack(int n, const vector<int>& w, const vector<int>& h) {
    vector<pair<int, int>> boards(n);
    for (int i = 0; i < n; i++) boards[i] = {w[i], h[i]};
    sort(boards.begin(), boards.end());
    vector<int> ends;
    for (int i = 0, j = 0; i < n; i = j) {
        vector<pair<int, int>> found;
        for (j = i; j < n && boards[j].first == boards[i].first; j++) {
            int k = upper_bound(ends.begin(), ends.end(), boards[j].second) - ends.begin();
            found.push_back({k, boards[j].second});  // viz: measure
        }
        for (auto [k, tall] : found) {
            if (k == (int)ends.size()) ends.push_back(tall);
            else if (tall < ends[k]) ends[k] = tall;
        }
    }
    return ends.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n), h(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> h[i];
    cout << tallestStack(n, w, h) << '\n';
    return 0;
}
