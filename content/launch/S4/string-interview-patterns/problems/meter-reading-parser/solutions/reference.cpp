#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long LOW = -2147483648LL, HIGH = 2147483647LL;
    int n;
    cin >> n;
    string line;
    getline(cin, line);   // the rest of the first line
    string out;
    for (int t = 0; t < n; t++) {
        getline(cin, line);
        size_t i = 0;
        while (i < line.size() && line[i] == ' ') i++;   // skip the leading spaces
        long long sign = 1;
        if (i < line.size() && (line[i] == '+' || line[i] == '-')) {
            if (line[i] == '-') sign = -1;
            i++;
        }
        long long value = 0;
        while (i < line.size() && line[i] >= '0' && line[i] <= '9') {
            value = value * 10 + (line[i] - '0');   // viz: digit
            if (value > 2147483648LL) break;   // already past every 32-bit value: the reading is clamped
            i++;
        }
        long long ans = max(LOW, min(HIGH, sign * value));
        out += to_string(ans);   // viz: done
        out += '\n';
    }
    cout << out;
    return 0;
}
