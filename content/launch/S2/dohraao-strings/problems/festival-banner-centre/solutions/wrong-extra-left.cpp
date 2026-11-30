#include <bits/stdc++.h>
using namespace std;

// Wrong: rounds the left side up, so when the padding is odd the extra star goes on the left.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w, t;
    cin >> w >> t;
    string rest;
    getline(cin, rest);
    string out;
    for (int k = 0; k < t; k++) {
        string line;
        getline(cin, line);
        int pad = w - (int)line.size();
        int left = (pad + 1) / 2;
        int right = pad - left;
        out += string(left, '*') + line + string(right, '*') + '\n';
    }
    cout << out;
    return 0;
}
