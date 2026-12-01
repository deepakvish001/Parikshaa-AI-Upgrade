#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string num;  // up to 10^5 digits: read it as text, never as a long long
        int k;
        cin >> num >> k;
        long long s = 0;
        for (char ch : num) s += ch - '0';                                     // viz: sum
        int r = (int)(s % k);
        int steps = min(r, k - r);
        out += to_string(steps) + "\n";                                        // viz: answer
    }
    cout << out;
    return 0;
}
