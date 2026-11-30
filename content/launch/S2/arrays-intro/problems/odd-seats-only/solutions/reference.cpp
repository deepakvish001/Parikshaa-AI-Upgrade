#include <bits/stdc++.h>
using namespace std;

// Seats 1, 3, 5, ... are boxes 0, 2, 4, ...: start at box 0 and jump by 2.
// A row of n seats has (n + 1) / 2 odd seats.
vector<int> oddSeats(const vector<int>& a) {
    int n = a.size();
    vector<int> res((n + 1) / 2);
    int j = 0;
    for (int i = 0; i < n; i += 2) {
        res[j] = a[i];  // viz: pick
        j++;
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> res = oddSeats(a);
    string out;
    for (int i = 0; i < (int)res.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(res[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
