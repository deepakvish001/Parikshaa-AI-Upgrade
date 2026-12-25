#include <bits/stdc++.h>
using namespace std;

pair<int, int> fullRows(int r, int c, const vector<string>& hall) {
    int total = 0, first = 0;
    for (int i = 0; i < r; i++) {
        bool full = true;
        for (int j = 0; j < c; j++) if (hall[i][j] == '.') full = false;
        if (full) {  // viz: row
            total++;
            if (first == 0) first = i + 1;
        }
    }
    return {total, first};
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<string> hall(r);
    for (string& row : hall) cin >> row;
    auto [total, first] = fullRows(r, c, hall);
    cout << total << ' ' << first << '\n';
    return 0;
}
