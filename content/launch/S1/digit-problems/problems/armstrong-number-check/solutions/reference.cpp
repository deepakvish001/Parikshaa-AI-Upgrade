#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                       // viz: read
    // pass 1: count the digits on a copy, because the loop destroys the number it works on
    long long t = n;
    int k = 0;
    while (t > 0) {
        k++;
        t = t / 10;
    }
    // pass 2: add each digit to the power k, again on a fresh copy
    t = n;                          // viz: copy
    long long total = 0;            // 9 nines give 9 * 9^9 = 3486784401: more than an int holds
    while (t > 0) {
        long long d = t % 10;
        long long p = 1;
        for (int i = 0; i < k; i++) {
            p = p * d;              // d to the power k by repeated multiplying, no pow()
        }
        total = total + p;          // viz: add
        t = t / 10;
    }
    if (total == n) {
        cout << "YES\n";            // viz: print
    } else {
        cout << "NO\n";             // viz: print
    }
    return 0;
}
