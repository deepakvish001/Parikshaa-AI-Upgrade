#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    bool found = false;
    // assumes the answer is at most 10^6 because n is: for n = 999999 or 10^6 nothing is found
    for (int m = n + 1; m <= 1000000 && !found; m++) {
        int t = m;
        int rev = 0;
        while (t > 0) {
            rev = rev * 10 + t % 10;
            t = t / 10;
        }
        if (rev == m) {
            cout << m << "\n";
            found = true;
        }
    }
    return 0;
}
