#include <bits/stdc++.h>
using namespace std;

void grow(int start, const vector<int>& a, vector<int>& path, vector<vector<int>>& found) {
    if (path.size() >= 2) found.push_back(path);
    bool used[19] = {false};
    for (int i = start; i < (int)a.size(); i++) {
        if (used[a[i] + 9] || (!path.empty() && a[i] < path.back())) continue;
        used[a[i] + 9] = true;
        path.push_back(a[i]);  // viz: take
        grow(i + 1, a, path, found);
        path.pop_back();
    }
}

// Return the different never-falling sequences of length 2 or more.
vector<vector<int>> listRising(int n, const vector<int>& a) {
    vector<vector<int>> found;
    vector<int> path;
    grow(0, a, path, found);
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<vector<int>> found = listRising(n, a);
    if (found.empty()) cout << "none\n";
    for (const auto& row : found) {
        for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
        cout << '\n';
    }
    return 0;
}
