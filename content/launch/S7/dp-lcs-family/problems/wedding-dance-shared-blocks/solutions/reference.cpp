#include <bits/stdc++.h>
using namespace std;

int blockSteps(const string& a, const string& b, int k) {
    int n = a.size(), m = b.size();
    vector<vector<int>> best(n + 1, vector<int>(m + 1, 0));
    vector<int> run(m + 1, 0), stop(m + 1, 0);
    for (int i = 1; i <= n; i++) {
        vector<int> newRun(m + 1, 0), newStop(m + 1, 0);
        for (int j = 1; j <= m; j++) {
            int top = std::max(best[i - 1][j], best[i][j - 1]);
            if (a[i - 1] == b[j - 1]) {
                int len = run[j - 1] + 1;
                newRun[j] = len;
                if (len >= k) {
                    int value = best[i - k][j - k] + k;
                    if (len > k && stop[j - 1] + 1 > value) value = stop[j - 1] + 1;
                    newStop[j] = value;  // viz: block
                    if (value > top) top = value;
                }
            }
            best[i][j] = top;
        }
        run = newRun;
        stop = newStop;
    }
    return best[n][m];
}

int main() {
    int k;
    string a, b;
    cin >> k >> a >> b;
    cout << blockSteps(a, b, k) << '\n';
    return 0;
}
