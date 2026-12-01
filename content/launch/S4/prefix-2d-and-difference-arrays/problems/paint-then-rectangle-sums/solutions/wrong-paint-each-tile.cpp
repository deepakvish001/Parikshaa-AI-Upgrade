#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: paints every tile of every throw and adds up every tile of every question.
// That is O((k + q) * area), about 4 * 10^10 tile steps for 4 * 10^4 lines of almost-full rectangles
// on a 1000 x 1000 wall.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, q;
    cin >> n >> m >> k >> q;
    vector<vector<long long>> wall(n + 1, vector<long long>(m + 1, 0));
    for (int t = 0; t < k; t++) {
        int r1, c1, r2, c2;
        long long v;
        cin >> r1 >> c1 >> r2 >> c2 >> v;
        for (int i = r1; i <= r2; i++)
            for (int j = c1; j <= c2; j++) wall[i][j] += v;
    }
    string out;
    for (int t = 0; t < q; t++) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        long long total = 0;
        for (int i = r1; i <= r2; i++)
            for (int j = c1; j <= c2; j++) total += wall[i][j];
        out += to_string(total);
        out += '\n';
    }
    cout << out;
    return 0;
}
