#include <bits/stdc++.h>
using namespace std;

// WRONG: decides the starting crowd from the FINAL total only: start = max(0, -(plus - minus)).
// A log like "-+" ends at 0 but was below 0 in the middle: someone left an empty room,
// so at least 1 person was inside at the start. This version says 0.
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
        int cur = 0, high = 0;
        for (char ch : s) {
            cur += (ch == '+') ? 1 : -1;
            high = max(high, cur);
        }
        int start = max(0, -cur);
        out += to_string(start) + " " + to_string(start + high) + "\n";
    }
    cout << out;
    return 0;
}
