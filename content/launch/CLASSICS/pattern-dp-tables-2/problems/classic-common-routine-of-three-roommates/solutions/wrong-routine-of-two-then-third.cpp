#include <bits/stdc++.h>
using namespace std;

string shared(const string& a, const string& b) {
    int n = a.size(), m = b.size();
    vector<vector<int>> t(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            t[i][j] = a[i - 1] == b[j - 1] ? t[i - 1][j - 1] + 1 : max(t[i - 1][j], t[i][j - 1]);
    string out;
    for (int i = n, j = m; i > 0 && j > 0;) {
        if (a[i - 1] == b[j - 1]) {
            out += a[i - 1];
            i--, j--;
        } else if (t[i - 1][j] >= t[i][j - 1]) {
            i--;
        } else {
            j--;
        }
    }
    reverse(out.begin(), out.end());
    return out;
}

int main() {
    string a, b, c;
    cin >> a >> b >> c;
    cout << shared(shared(a, b), c).size() << '\n';
}
