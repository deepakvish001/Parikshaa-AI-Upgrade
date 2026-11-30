#include <bits/stdc++.h>
using namespace std;

// Return the fewest repaints that turn s (n lights, '0' red, '1' green) into 0...01...1.
int solve(int n, const string& s) {
    // TODO
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        out += to_string(solve(n, s));
        out += '\n';
    }
    cout << out;
    return 0;
}
