#include <bits/stdc++.h>
using namespace std;

// guest j goes from stop start[j] to stop end[j]. Return {largest load, pieces with it}.
pair<int, int> busiestPieces(int n, const vector<int>& start, const vector<int>& end) {
    vector<pair<int, int>> marks = {{0, 0}, {n, 0}};
    for (size_t j = 0; j < start.size(); j++) {
        int a = start[j], b = end[j];
        int cw = (b - a + n) % n;
        int first = a - 1, length = cw;
        if (cw > n - cw) first = b - 1, length = n - cw;
        int last = first + length;
        marks.push_back({first, 1});
        if (last <= n) {
            marks.push_back({last, -1});
        } else {
            marks.push_back({n, -1});
            marks.push_back({0, 1});
            marks.push_back({last - n, -1});
        }
    }
    sort(marks.begin(), marks.end());
    int best = 0, how = 0, load = 0, seen = 0;
    for (auto [at, change] : marks) {
        int width = at - seen;
        if (width > 0) {
            if (load > best) best = load, how = width;
            else if (load == best) how += width;
        }
        load += change;  // viz: mark
        seen = at;
    }
    return {best, how};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> start(m), end(m);
    for (int j = 0; j < m; j++) cin >> start[j] >> end[j];
    auto [best, how] = busiestPieces(n, start, end);
    cout << best << ' ' << how << '\n';
    return 0;
}
