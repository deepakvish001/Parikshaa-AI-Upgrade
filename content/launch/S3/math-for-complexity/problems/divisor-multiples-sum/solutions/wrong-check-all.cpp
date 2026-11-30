#include <bits/stdc++.h>
using namespace std;

// Bug (speed): for every j it tests every i <= j. That is n(n + 1) / 2 tests,
// about 5 * 10^9 for n = 10^5, each with a division: far too slow.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    string line;
    for (int j = 1; j <= n; j++) {
        int total = 0;
        for (int i = 1; i <= j; i++)
            if (j % i == 0) total += a[i];
        if (j > 1) line += ' ';
        line += to_string(total);
    }
    line += '\n';
    cout << line;
    return 0;
}
