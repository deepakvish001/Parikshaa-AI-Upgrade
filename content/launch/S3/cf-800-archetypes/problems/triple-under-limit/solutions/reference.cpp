#include <bits/stdc++.h>
using namespace std;

// Every triple a <= b <= c <= n: about n^3 / 6 = 1.35 * 10^6 for n = 200, nothing for C++.
// With c the longest side, a^2 + b^2 >= c^2 means no angle above 90 degrees, and it
// already implies a + b > c. Squares are at most 40000, so int is enough.
int main() {
    int n;
    cin >> n;
    long long count = 0;
    for (int c = 1; c <= n; c++)
        for (int b = 1; b <= c; b++)
            for (int a = 1; a <= b; a++)
                if (a * a + b * b >= c * c) {
                    count++;                                                   // viz: good
                }
    cout << count << "\n";                                                     // viz: answer
    return 0;
}
