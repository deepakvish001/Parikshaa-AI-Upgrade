#include <bits/stdc++.h>
using namespace std;

// Return a new array with the roll numbers at seats 1, 3, 5, ... (seat 1 is box 0).
vector<int> oddSeats(const vector<int>& a) {
    int n = a.size();
    vector<int> res((n + 1) / 2);
    // TODO: your code here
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
