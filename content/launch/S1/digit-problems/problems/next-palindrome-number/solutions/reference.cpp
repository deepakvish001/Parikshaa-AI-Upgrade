#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int m = n + 1;                      // viz: start
    bool found = false;
    while (!found) {
        int t = m;
        int rev = 0;
        while (t > 0) {
            rev = rev * 10 + t % 10;    // viz: rev
            t = t / 10;
        }
        if (rev == m) {
            found = true;               // viz: found
        } else {
            m = m + 1;                  // viz: next
        }
    }
    cout << m << "\n";                  // viz: print
    return 0;
}
