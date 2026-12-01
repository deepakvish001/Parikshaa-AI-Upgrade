#include <bits/stdc++.h>
using namespace std;

// c is up to 10^18, so c, s and the answer are long long. No double anywhere.
long long secondsNeeded(long long c, long long s) {
    long long full = c / s;       // viz: full
    long long left = c % s;       // viz: left
    if (left > 0) {
        full = full + 1;          // viz: extra
    }
    return full;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        long long c, s;
        cin >> c >> s;
        out += to_string(secondsNeeded(c, s));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
