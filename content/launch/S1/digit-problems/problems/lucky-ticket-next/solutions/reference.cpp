#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int m = n;                          // viz: start
    bool found = false;
    while (!found) {
        int left = m / 1000;
        int right = m % 1000;           // viz: split
        int sl = 0;
        int t = left;
        while (t > 0) {
            sl = sl + t % 10;
            t = t / 10;
        }
        int sr = 0;
        t = right;
        while (t > 0) {
            sr = sr + t % 10;
            t = t / 10;
        }
        if (sl == sr) {                 // viz: check
            found = true;               // viz: found
        } else {
            m = m + 1;                  // viz: next
        }
    }
    cout << setw(6) << setfill('0') << m << "\n";   // viz: print
    return 0;
}
