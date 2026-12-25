#include <bits/stdc++.h>
using namespace std;

// rows holds n strings of . and o. Return the number of hoards with at least k coins.
int bigHoards(const vector<string>& rows, int k) {
    int n = rows.size(), m = rows[0].size();
    vector<char> coin(n * m);
    for (int v = 0; v < n * m; v++) coin[v] = rows[v / m][v % m] == 'o';
    int answer = 0;
    for (int start = 0; start < n * m; start++) {
        if (!coin[start]) continue;
        coin[start] = 0;
        vector<int> todo = {start};
        int found = 0;
        while (!todo.empty()) {
            int v = todo.back();
            todo.pop_back();
            found++;  // viz: dig
            int r = v / m, c = v % m;
            for (int a = r - 1; a <= r + 1; a++) {
                for (int b = c - 1; b <= c + 1; b++) {
                    if (a >= 0 && a < n && b >= 0 && b < m && (a == r || b == c) && coin[a * m + b]) {
                        coin[a * m + b] = 0;
                        todo.push_back(a * m + b);
                    }
                }
            }
        }
        if (found >= k) answer++;
    }
    return answer;
}

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<string> rows(n);
    for (auto& row : rows) cin >> row;
    cout << bigHoards(rows, k) << '\n';
    return 0;
}
