#include <bits/stdc++.h>
using namespace std;

void walk(int post, int need, const vector<int>& val, const vector<int>& left, const vector<int>& right,
          vector<int>& path, vector<vector<int>>& found) {
    path.push_back(val[post]);
    need -= val[post];
    if (need < 0) { path.pop_back(); return; }
    if (!left[post] && !right[post]) {
        if (need == 0) found.push_back(path);  // viz: keep
    } else {
        if (left[post]) walk(left[post], need, val, left, right, path, found);
        if (right[post]) walk(right[post], need, val, left, right, path, found);
    }
    path.pop_back();
}

// left[i] and right[i] are the children of post i, 0 for none. Return the walks.
vector<vector<int>> pathSum(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right, int target) {
    vector<vector<int>> found;
    vector<int> path;
    walk(1, target, val, left, right, path, found);
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, target;
    cin >> n >> target;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i];
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    auto found = pathSum(n, val, left, right, target);
    cout << found.size() << '\n';
    for (const auto& points : found) {
        for (size_t i = 0; i < points.size(); i++) cout << (i ? " " : "") << points[i];
        cout << '\n';
    }
    return 0;
}
