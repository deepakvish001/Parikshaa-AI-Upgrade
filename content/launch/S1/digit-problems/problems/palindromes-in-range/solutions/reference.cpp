#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    cin >> a >> b;
    int count = 0;
    for (int i = a; i <= b; i++) {      // b is included
        int t = i;                      // viz: pick
        int rev = 0;                    // the reverse of a number up to 10^9 fits in an int
        while (t > 0) {
            rev = rev * 10 + t % 10;    // viz: rev
            t = t / 10;
        }
        if (rev == i) {
            count++;                    // viz: count
        }
    }
    cout << count << "\n";              // viz: print
    return 0;
}
