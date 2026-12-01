#include <cmath>
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                // viz: read
    int count = 0;
    for (int a = 1; a <= n; a++) {
        for (int b = a + 1; b <= n; b++) {
            int s = a * a + b * b;
            if (s > n * n) {
                break;                       // viz: stop
            }
            int c = (int) sqrt((double) s);
            while (c * c > s) {
                c--;
            }
            while ((c + 1) * (c + 1) <= s) {
                c++;
            }
            if (c * c == s) {
                count++;                     // viz: found
            }
        }
    }
    cout << count << "\n";                   // viz: print
    return 0;
}
