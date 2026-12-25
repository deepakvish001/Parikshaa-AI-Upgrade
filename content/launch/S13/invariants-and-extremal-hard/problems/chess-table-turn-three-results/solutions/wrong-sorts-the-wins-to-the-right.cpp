#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> table(n), out(n, string(n, '0'));
    vector<int> wins(n, 0);
    for (int i = 0; i < n; i++) {
        cin >> table[i];
        for (char ch : table[i]) wins[i] += ch == '1';
    }
    for (int i = 0; i < n; i++) {
        int need = wins[i];
        for (int j = 0; j < i; j++) need -= out[i][j] == '1';
        for (int j = n - 1; j > i; j--) {
            if (need > 0) {
                out[i][j] = '1';
                need--;
            } else {
                out[j][i] = '1';
            }
        }
    }
    for (auto& row : out) cout << row << '\n';
}
