#include <bits/stdc++.h>
using namespace std;

// checks holds {i, j, size}, 1-based starts. Return a pair {x, y} for every check.
vector<pair<int, int>> compareWindows(const vector<int>& colours, const vector<array<int, 3>>& checks) {
    mt19937_64 pick(chrono::steady_clock::now().time_since_epoch().count());
    vector<unsigned long long> weight(100001);
    for (int v = 0; v <= 100000; v++) weight[v] = v;
    int n = colours.size();
    vector<long long> ones(n + 1, 0), squares(n + 1, 0);
    vector<unsigned long long> mark(n + 1, 0);
    for (int p = 0; p < n; p++) {
        long long v = colours[p];
        ones[p + 1] = ones[p] + v;
        squares[p + 1] = squares[p] + v * v;
        mark[p + 1] = mark[p] + weight[v];
    }
    vector<pair<int, int>> answers;
    for (auto [i, j, size] : checks) {
        int a = i - 1, b = j - 1;
        long long d1 = ones[a + size] - ones[a] - ones[b + size] + ones[b];
        long long d2 = squares[a + size] - squares[a] - squares[b + size] + squares[b];
        unsigned long long h = mark[a + size] - mark[a] - mark[b + size] + mark[b];
        pair<int, int> answer{-1, -1};
        if (d1 == 0) {
            if (d2 == 0 && h == 0) answer = {0, 0};
        } else if (d2 % d1 == 0) {
            long long total = d2 / d1, x = (total + d1) / 2, y = total - x;
            if ((total + d1) % 2 == 0 && x >= 1 && x <= 100000 && y >= 1 && y <= 100000 && h == weight[x] - weight[y])
                answer = {(int)x, (int)y};
        }
        answers.push_back(answer);  // viz: check
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> colours(n);
    for (int& v : colours) cin >> v;
    vector<array<int, 3>> checks(q);
    for (auto& c : checks) cin >> c[0] >> c[1] >> c[2];
    for (auto [x, y] : compareWindows(colours, checks)) cout << x << ' ' << y << '\n';
    return 0;
}
