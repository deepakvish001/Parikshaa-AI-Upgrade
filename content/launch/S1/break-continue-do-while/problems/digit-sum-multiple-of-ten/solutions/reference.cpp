#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                        // viz: read
    int m = n;
    while (true) {
        int t = m;
        int s = 0;
        while (t > 0) {
            s += t % 10;
            t /= 10;
        }
        if (s % 10 == 0) {                           // viz: test
            break;                                   // viz: found
        }
        m++;                                         // viz: next
    }
    cout << m << "\n";                               // viz: print
    return 0;
}
