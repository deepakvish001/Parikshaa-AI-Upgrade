#include <bits/stdc++.h>
using namespace std;

string oneTape(const string& a, const string& b) {
    int n = a.size(), m = b.size();
    vector<vector<int>> need(n + 1, vector<int>(m + 1, 0));
    for (int j = 0; j <= m; j++) need[n][j] = m - j;
    for (int i = n - 1; i >= 0; i--) {
        need[i][m] = n - i;
        for (int j = m - 1; j >= 0; j--) {
            if (a[i] == b[j]) need[i][j] = need[i + 1][j + 1] + 1;
            else need[i][j] = std::min(need[i + 1][j], need[i][j + 1]) + 1;
        }
    }
    string tape;
    int i = 0, j = 0;
    while (i < n && j < m) {
        char letter;
        if (a[i] == b[j]) letter = a[i];
        else if (need[i + 1][j] < need[i][j + 1] || (need[i + 1][j] == need[i][j + 1] && a[i] < b[j])) letter = a[i];
        else letter = b[j];
        tape += letter;  // viz: take
        if (a[i] == letter) {
            i++;
            if (b[j] == letter) j++;
        } else {
            j++;
        }
    }
    return tape + a.substr(i) + b.substr(j);
}

int main() {
    string a, b;
    cin >> a >> b;
    cout << oneTape(a, b) << '\n';
    return 0;
}
