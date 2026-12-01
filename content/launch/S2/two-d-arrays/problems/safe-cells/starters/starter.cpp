#include <bits/stdc++.h>
using namespace std;

// The 4 neighbours: up, down, left, right.
const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

// Return a new grid: every '.' becomes the number of mines among its 4 neighbours, '*' stays.
vector<string> markCounts(const vector<string>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<string> result = g;
    // TODO: your code here
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (int r = 0; r < n; r++) cin >> g[r];
    vector<string> result = markCounts(g);
    string out;
    for (int r = 0; r < n; r++) {
        out += result[r];
        out += '\n';
    }
    cout << out;
    return 0;
}
