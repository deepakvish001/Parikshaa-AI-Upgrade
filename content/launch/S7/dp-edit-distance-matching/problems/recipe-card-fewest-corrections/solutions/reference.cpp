#include <bits/stdc++.h>
using namespace std;

int fewestFixes(const string& a, const string& b) {
    int m = b.size();
    vector<int> prev(m + 1), cur(m + 1);
    for (int j = 0; j <= m; j++) prev[j] = j;
    for (int i = 1; i <= (int)a.size(); i++) {
        cur[0] = i;
        for (int j = 1; j <= m; j++) {
            int best = prev[j - 1] + (a[i - 1] != b[j - 1]);
            best = min(best, prev[j] + 1);
            cur[j] = min(best, cur[j - 1] + 1);
        }
        prev = cur;  // viz: row
    }
    return prev[m];
}

int main() {
    string a, b;
    cin >> a >> b;
    cout << fewestFixes(a, b) << '\n';
    return 0;
}
