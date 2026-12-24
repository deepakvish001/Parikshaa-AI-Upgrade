#include <bits/stdc++.h>
using namespace std;

int queueWays(int a, int b, int c, int m) {
    vector<int> row(b + 1, 0);
    for (int i = 0; i <= a; i++) {
        int left = 0;
        for (int j = 0; j <= b; j++) {
            int box = c + i - j, value = 0;
            if (box >= 0 && box <= m) value = (i == 0 && j == 0) ? 1 : (row[j] + left) % 1000000007;
            row[j] = left = value;
        }  // viz: row
    }
    return row[b];
}

int main() {
    int a, b, c, m;
    cin >> a >> b >> c >> m;
    cout << queueWays(a, b, c, m) << '\n';
    return 0;
}
