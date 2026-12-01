#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: for every number x from 1 to n it scans all the badges to ask
// "is x here?". When most numbers are missing, every scan reads all n badges: about n^2 = 10^10
// checks for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> b(n);
    for (int i = 0; i < n; i++) cin >> b[i];
    string out;
    for (int x = 1; x <= n; x++) {
        bool found = false;
        for (int i = 0; i < n; i++) {
            if (b[i] == x) {
                found = true;
                break;
            }
        }
        if (!found) {
            if (!out.empty()) out += ' ';
            out += to_string(x);
        }
    }
    if (out.empty()) out = "NONE";
    cout << out << "\n";
    return 0;
}
