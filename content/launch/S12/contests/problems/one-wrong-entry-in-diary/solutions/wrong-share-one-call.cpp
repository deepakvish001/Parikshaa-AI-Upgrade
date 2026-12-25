#include <bits/stdc++.h>
using namespace std;

// Return how many positions of diary can be struck out.
int strikeChoices(const vector<int>& diary, const vector<int>& record) {
    int m = diary.size(), n = record.size();
    vector<int> need(m + 1, n + 1), start(m + 1, -1);
    need[0] = 0;
    for (int j = 0, k = 0; j < n; j++)
        if (k < m && record[j] == diary[k]) need[++k] = j + 1;
    start[m] = n;
    for (int j = n - 1, k = m - 1; j >= 0; j--)
        if (k >= 0 && record[j] == diary[k]) start[k--] = j;
    int total = 0;
    for (int i = 0; i < m; i++) {
        if (need[i] <= start[i + 1] + 1) total++;  // viz: strike
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<int> diary(m), record(n);
    for (int& v : diary) cin >> v;
    for (int& v : record) cin >> v;
    cout << strikeChoices(diary, record) << '\n';
    return 0;
}
