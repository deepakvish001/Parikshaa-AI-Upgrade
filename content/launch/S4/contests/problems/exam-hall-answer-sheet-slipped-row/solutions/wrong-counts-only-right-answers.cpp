#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    string key, sheet;
    cin >> n >> key >> sheet;
    int above = 0;
    for (int i = 0; i < n; i++) above += key[i] == sheet[i];
    int most = above, below = 0, row = -1;
    for (int p = n - 1; p >= 0; p--) {
        above -= key[p] == sheet[p];
        if (p + 1 < n) below += key[p] == sheet[p + 1];
        if (above + below > most) {
            most = above + below;
            row = p;
        }
    }
    if (row >= 0) sheet = sheet.substr(0, row) + sheet.substr(row + 1) + ".";
    int total = 0;
    for (int i = 0; i < n; i++)
        if (sheet[i] != '.') total += key[i] == sheet[i] ? 3 : -1;
    cout << total << '\n';
    return 0;
}
