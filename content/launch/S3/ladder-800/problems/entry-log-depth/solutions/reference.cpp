#include <bits/stdc++.h>
using namespace std;

// Walk the log once. low = the lowest point of the running change (including 0 before the
// first event). The room never goes below 0 people, so at least -low were inside at the start.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        string s;
        cin >> n >> s;
        int cur = 0, low = 0, high = 0;
        for (char ch : s) {
            cur += (ch == '+') ? 1 : -1;
            if (cur < low) {
                low = cur;                                                     // viz: low
            }
            if (cur > high) {
                high = cur;                                                    // viz: high
            }
        }
        int start = -low;
        out += to_string(start) + " " + to_string(start + high) + "\n";        // viz: answer
    }
    cout << out;
    return 0;
}
