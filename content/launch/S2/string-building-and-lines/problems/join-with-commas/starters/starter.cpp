#include <bits/stdc++.h>
using namespace std;

// Return all the values as one string, joined by ", " (a comma and a space).
// Nothing comes after the last value. Example: {12, -5, 0} gives "12, -5, 0".
// Build it with r += ..., never r = r + ... (that copies the whole string each time).
string joinWithCommas(const vector<int>& values) {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> values(n);
    for (int i = 0; i < n; i++) cin >> values[i];
    cout << joinWithCommas(values) << '\n';
    return 0;
}
