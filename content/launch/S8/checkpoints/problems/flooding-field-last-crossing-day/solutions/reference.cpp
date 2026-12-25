#include <bits/stdc++.h>
using namespace std;

bool canCross(const vector<int>& flat, int r, int c, int w, int day) {
    int size = r * c;
    vector<int> best(size, size + 1);
    vector<char> done(size, 0);
    deque<int> queue;
    auto wet = [&](int x) { return flat[x] <= day ? 1 : 0; };
    for (int x = 0; x < size; x += c) {
        best[x] = wet(x);
        if (wet(x)) queue.push_back(x);
        else queue.push_front(x);
    }
    while (!queue.empty()) {
        int x = queue.front();
        queue.pop_front();
        if (done[x]) continue;
        done[x] = 1;
        if (best[x] > w) return false;
        if (x % c == c - 1) return true;
        int near[4] = {x - c, x + c, x % c ? x - 1 : -1, (x + 1) % c ? x + 1 : -1};
        for (int y : near) {
            if (y < 0 || y >= size) continue;
            int value = best[x] + wet(y);
            if (value < best[y]) {
                best[y] = value;
                if (wet(y)) queue.push_back(y);
                else queue.push_front(y);
            }
        }
    }
    return false;
}

int lastDay(const vector<vector<int>>& t, int w) {
    int r = t.size(), c = t[0].size();
    vector<int> flat;
    for (const auto& row : t) flat.insert(flat.end(), row.begin(), row.end());
    vector<int> days = flat;
    sort(days.begin(), days.end());
    days.erase(unique(days.begin(), days.end()), days.end());
    int lo = 0, hi = days.size();
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (canCross(flat, r, c, w, days[mid]))  // viz: try
            lo = mid + 1;  // viz: yes
        else
            hi = mid;  // viz: no
    }
    return lo < (int)days.size() ? days[lo] - 1 : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, w;
    cin >> r >> c >> w;
    vector<vector<int>> t(r, vector<int>(c));
    for (auto& row : t)
        for (int& v : row) cin >> v;
    cout << lastDay(t, w) << '\n';
    return 0;
}
