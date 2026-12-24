#include <bits/stdc++.h>
using namespace std;

// fort holds the rows. Return the largest gap of a walk of at most s steps, or -1.
int bestGap(const vector<string>& fort, int s) {
    int r = fort.size(), c = fort[0].size(), n = r * c;
    string grid;
    for (const string& row : fort) grid += row;
    auto near = [&](int u, int k) {
        if (k == 0) return u >= c ? u - c : -1;
        if (k == 1) return u + c < n ? u + c : -1;
        if (k == 2) return u % c ? u - 1 : -1;
        return u % c + 1 < c ? u + 1 : -1;
    };
    vector<int> gap(n, -1), queue;
    for (int u = 0; u < n; u++)
        if (grid[u] == 'G') {
            gap[u] = 0;
            queue.push_back(u);
        }
    for (size_t h = 0; h < queue.size(); h++) {
        int u = queue[h];
        for (int k = 0; k < 4; k++) {
            int v = near(u, k);
            if (v >= 0 && gap[v] < 0 && grid[v] != '#') {
                gap[v] = gap[u] + 1;  // viz: spread
                queue.push_back(v);
            }
        }
    }
    auto fits = [&](int g) {
        if (gap[0] < g) return false;
        vector<int> d(n, -1), todo = {0};
        d[0] = 0;
        for (size_t h = 0; h < todo.size(); h++) {
            int u = todo[h];
            for (int k = 0; k < 4; k++) {
                int v = near(u, k);
                if (v >= 0 && d[v] < 0 && gap[v] >= g && grid[v] != '#') {
                    d[v] = d[u] + 1;
                    todo.push_back(v);
                }
            }
        }
        return d[n - 1] >= 0 && d[n - 1] <= s;
    };
    int low = -1, high = r + c;
    while (high - low > 1) {
        int mid = (low + high) / 2;
        if (fits(mid)) low = mid;
        else high = mid;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, s;
    cin >> r >> c >> s;
    vector<string> fort(r);
    for (auto& row : fort) cin >> row;
    cout << bestGap(fort, s) << '\n';
    return 0;
}
