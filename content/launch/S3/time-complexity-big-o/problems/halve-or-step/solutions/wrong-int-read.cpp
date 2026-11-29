#include <bits/stdc++.h>
using namespace std;

// Bug: n is an int. Reading a value above 2147483647 fails, n becomes INT_MAX and cin stops reading.
int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        int steps = 0;
        while (n > 1) {
            steps++;
            if (n % 2 == 0) n /= 2;
            else n -= 1;
        }
        cout << steps << "\n";
    }
    return 0;
}
