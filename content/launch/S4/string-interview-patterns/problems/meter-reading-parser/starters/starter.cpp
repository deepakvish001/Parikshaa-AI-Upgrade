#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string line;
    getline(cin, line);   // the rest of the first line
    string out;
    for (int t = 0; t < n; t++) {
        getline(cin, line);   // the whole slip line, spaces included
        long long ans = 0;
        // TODO: skip the leading spaces, read an optional sign and the digits, clamp to 32 bits
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
