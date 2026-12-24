#include <bits/stdc++.h>
using namespace std;

int longestShared(const string& a, const string& b) {
    int m = b.size();
    vector<array<int, 5>> prev(m + 1, array<int, 5>{}), cur = prev;
    for (char x : a) {
        int g = x - 'A';
        for (int j = 1; j <= m; j++) {
            for (int c = 0; c < 5; c++) cur[j][c] = max(prev[j][c], cur[j - 1][c]);
            if (x == b[j - 1]) {
                int old = 0;
                for (int c = 0; c < 5; c++)
                    if (c != g) old = max(old, prev[j - 1][c]);
                cur[j][g] = max(cur[j][g], old + 1);  // viz: match
            }
        }
        prev = cur;
    }
    return *max_element(prev[m].begin(), prev[m].end());
}

int main() {
    string a, b;
    cin >> a >> b;
    cout << longestShared(a, b) << '\n';
    return 0;
}
