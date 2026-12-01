#include <bits/stdc++.h>
using namespace std;

// Mistake: trusts stoll. stoll("7kg") returns 7 without any error: it reads the digits at the
// front and ignores the rest. So "7kg" and "50/-" are counted as 7 and 50.
int main() {
    string tok;
    long long count = 0, total = 0;
    while (cin >> tok) {
        try {
            long long v = stoll(tok);
            count++;
            total += v;
        } catch (...) {
        }
    }
    cout << count << " " << total << "\n";
    return 0;
}
