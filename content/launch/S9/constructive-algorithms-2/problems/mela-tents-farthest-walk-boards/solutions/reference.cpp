#include <bits/stdc++.h>
using namespace std;

// e[i] is the board of tent i+1. Fill edges and return true, or return false.
bool campPaths(int n, const vector<int>& e, vector<pair<int, int>>& edges) {
    int top = *max_element(e.begin(), e.end());
    int mid = (top + 1) / 2;
    if (top >= n) return false;
    vector<vector<int>> withNumber(top + 1);
    for (int i = 0; i < n; i++) withNumber[e[i]].push_back(i + 1);
    for (int v = 0; v <= top; v++) {
        int have = withNumber[v].size();
        if (v < mid && have) return false;
        if (v == mid && have != 1 + top % 2) return false;
        if (v > mid && have < 2) return false;
    }
    vector<int> path;
    for (int i = 0; i <= top; i++) {
        vector<int>& bucket = withNumber[std::max(i, top - i)];
        path.push_back(bucket.back());  // viz: path
        bucket.pop_back();
    }
    for (int i = 0; i < top; i++) edges.push_back({path[i], path[i + 1]});
    for (int v = mid + 1; v <= top; v++) {
        for (int tent : withNumber[v]) {
            edges.push_back({path[v - 1], tent});  // viz: hang
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> e(n);
    for (int& x : e) cin >> x;
    vector<pair<int, int>> edges;
    if (!campPaths(n, e, edges)) {
        cout << "NO\n";
        return 0;
    }
    cout << "YES\n";
    for (auto& edge : edges) cout << edge.first << ' ' << edge.second << '\n';
    return 0;
}
