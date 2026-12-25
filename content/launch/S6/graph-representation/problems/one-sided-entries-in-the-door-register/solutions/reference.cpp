#include <bits/stdc++.h>
using namespace std;

// rows[i][j] is '1' when room i+1 lists room j+1. Return {doubtful pairs, room}.
pair<int, int> registerCheck(int n, const vector<string>& rows) {
    vector<int> times(n + 1, 0);
    int total = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (rows[i][j] != rows[j][i]) {
                total++;
                times[i + 1]++;
                times[j + 1]++;  // viz: bad
            }
        }
    }
    if (total == 0) return {0, 0};
    int room = max_element(times.begin(), times.end()) - times.begin();
    return {total, room};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> rows(n);
    for (auto& r : rows) cin >> r;
    auto [total, room] = registerCheck(n, rows);
    cout << total << ' ' << room << '\n';
    return 0;
}
