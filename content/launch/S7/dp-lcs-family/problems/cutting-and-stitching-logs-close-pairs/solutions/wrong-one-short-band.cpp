#include <bits/stdc++.h>
using namespace std;

int closePairs(const string& a, const string& b, int d) {
    int n = a.size(), width = 2 * d + 1;
    vector<int> prev(width + 1, 0), cur(width + 1, 0);
    for (int i = 1; i <= n; i++) {
        int left = prev[0];
        for (int k = 0; k < width; k++) {
            int j = i - d + k;
            left = max(left, prev[k + 1]);
            if (j > 0 && j <= n && abs(i - j) < d && b[j - 1] == a[i - 1]) left = max(left, prev[k] + 1);
            cur[k] = left;
        }
        cur[width] = left;
        prev = cur;  // viz: row
    }
    return prev[d];
}

int main() {
    ios::sync_with_stdio(false);
    string a, b;
    int d;
    cin >> a >> b >> d;
    cout << closePairs(a, b, d) << '\n';
    return 0;
}
