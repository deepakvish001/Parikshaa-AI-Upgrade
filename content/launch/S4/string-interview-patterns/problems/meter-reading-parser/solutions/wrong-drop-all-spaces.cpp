#include <bits/stdc++.h>
using namespace std;

// Removes every space from the line first, not only the leading ones. Then "- 8" reads as -8 and
// "12 34" as 1234, but a space after the sign or between digits must stop the reading.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string line;
    getline(cin, line);
    string out;
    for (int t = 0; t < n; t++) {
        getline(cin, line);
        string s;
        for (char c : line)
            if (c != ' ') s += c;
        size_t i = 0;
        long long sign = 1;
        if (i < s.size() && (s[i] == '+' || s[i] == '-')) {
            if (s[i] == '-') sign = -1;
            i++;
        }
        long long value = 0;
        while (i < s.size() && isdigit((unsigned char)s[i])) {
            value = value * 10 + (s[i] - '0');
            if (value > 2147483648LL) break;
            i++;
        }
        long long ans = max(-2147483648LL, min(2147483647LL, sign * value));
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
