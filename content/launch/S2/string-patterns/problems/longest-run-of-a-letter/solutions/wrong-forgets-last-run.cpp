#include <bits/stdc++.h>
using namespace std;

// Wrong: compares a run with the best only when a DIFFERENT letter arrives, and has no check
// after the loop. The last run of the word is never compared: baaa gives b 1 instead of a 3.
string longestRun(const string& w) {
    char bestCh = w[0];
    int bestLen = 0;
    int cur = 1;
    for (int i = 1; i < (int)w.size(); i++) {
        if (w[i] == w[i - 1]) {
            cur++;
        } else {
            if (cur > bestLen) {
                bestLen = cur;
                bestCh = w[i - 1];
            }
            cur = 1;
        }
    }
    return string(1, bestCh) + " " + to_string(bestLen);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string w;
        cin >> w;
        cout << longestRun(w) << '\n';
    }
    return 0;
}
