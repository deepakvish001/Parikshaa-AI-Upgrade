#include <bits/stdc++.h>
using namespace std;

// Return base multiplied by itself exp times, using a loop (no pow).
// power(b, 0) must be 1. The answer can be up to 10^18, so it is a long long.
long long power(long long base, int exp) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long s;
        int h;
        cin >> s >> h;
        out += to_string(s * power(2, h));
        out += '\n';
    }
    cout << out;
    return 0;
}
