#include <bits/stdc++.h>
using namespace std;

void go(int rest, int low, vector<int>& path, vector<vector<int>>& ways) {
    for (int f = low; f <= rest / f; f++) {
        if (rest % f) continue;
        path.push_back(f);  // viz: take
        go(rest / f, f, path, ways);
        path.push_back(rest / f);
        ways.push_back(path);  // viz: way
        path.pop_back();
        path.pop_back();
    }
}

// Return the plans; each plan holds numbers from small to large.
vector<vector<int>> factorWays(int n) {
    vector<vector<int>> ways;
    vector<int> path;
    go(n, 2, path, ways);
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> ways = factorWays(n);
    cout << ways.size() << '\n';
    for (const auto& way : ways) {
        for (size_t i = 0; i < way.size(); i++) cout << (i ? " " : "") << way[i];
        cout << '\n';
    }
    return 0;
}
