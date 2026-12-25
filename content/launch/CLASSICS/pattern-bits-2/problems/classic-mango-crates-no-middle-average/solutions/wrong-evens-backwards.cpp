#include <bits/stdc++.h>
using namespace std;

// Return 1..n, each once, in a fair order.
vector<int> arrange(int n) {
    vector<int> turned;
    for (int v = 1; v <= n; v += 2) turned.push_back(v);
    for (int v = n - n % 2; v >= 2; v -= 2) turned.push_back(v);
    return turned;
    vector<int> row = {1};
    for (int size = 1; size < n; size *= 2) {
        vector<int> grown;
        for (int x : row)
            if (2 * x - 1 <= n) grown.push_back(2 * x - 1);  // viz: odd
        for (int x : row)
            if (2 * x <= n) grown.push_back(2 * x);  // viz: even
        row = grown;
    }
    return row;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t-- > 0) {
        int n;
        cin >> n;
        vector<int> row = arrange(n);
        for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
        cout << '\n';
    }
    return 0;
}
