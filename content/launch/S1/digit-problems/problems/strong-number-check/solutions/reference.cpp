#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                           // viz: read
    int total = 0;                      // at most 10 x 9! = 3628800: an int is enough
    int t = n;                          // work on a copy: n is needed at the end
    while (t > 0) {
        int d = t % 10;                 // viz: digit
        int fact = 1;                   // d! = 1 x 2 x ... x d, and 0! = 1 (the loop below does not run)
        for (int i = 1; i <= d; i++) {
            fact = fact * i;
        }
        total = total + fact;           // viz: add
        t = t / 10;
    }
    cout << (total == n ? "YES" : "NO") << "\n";    // viz: print
    return 0;
}
