#include <bits/stdc++.h>
using namespace std;

int longestRun(long long n) {
    int clean = 0, changed = 0, best = 0;
    for (int place = 0; place < 32; place++) {
        if ((n >> place) & 1) {
            clean++;
            changed++;
        } else {
            changed = clean + 1;
            clean = 0;
        }
        if (changed > best) {
            best = changed;  // viz: better
        }
    }
    return best;
}

int main() {
    int t;
    cin >> t;
    for (int i = 0; i < t; i++) {
        long long n;
        cin >> n;
        cout << longestRun(n) << (i + 1 < t ? ' ' : '\n');
    }
    return 0;
}
