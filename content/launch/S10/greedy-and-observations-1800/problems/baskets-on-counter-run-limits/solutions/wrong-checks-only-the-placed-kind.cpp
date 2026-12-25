#include <bits/stdc++.h>
using namespace std;

// Return one valid row as kind numbers 1..m, or an empty vector when none exists.
vector<int> buildRow(const vector<int>& c, const vector<int>& lim) {
    int m = c.size();
    vector<int> left = c, row;
    long long total = 0;
    for (int x : c) total += x;
    for (int i = 0; i < m; i++)
        if (left[i] > lim[i] * (total - left[i] + 1)) return {};
    int last = -1, run = 0;
    for (int step = 0, all = total; step < all; step++) {
        for (int x = 0; x < m; x++) {
            if (!left[x] || (x == last && run == lim[x])) continue;
            int now = x == last ? run + 1 : 1;
            left[x]--;
            total--;
            bool safe = true;
            for (int i = 0; i < m; i++) {
                long long room = lim[i] * (total - left[i] + 1) - (i == x ? now : 0);
                if (i == x && left[i] > room) safe = false;
            }
            if (safe) {
                row.push_back(x + 1);  // viz: place
                last = x;
                run = now;
                break;
            }
            left[x]++;
            total++;
        }
    }
    if (total > 0) return {};
    return row;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> c(m), lim(m);
    for (int& x : c) cin >> x;
    for (int& x : lim) cin >> x;
    vector<int> row = buildRow(c, lim);
    if (row.empty()) cout << -1;
    for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
    cout << '\n';
    return 0;
}
