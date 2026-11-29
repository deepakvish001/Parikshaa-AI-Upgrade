#include <cmath>
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                        // viz: read
    int ways = 0;
    for (int a = 0; a * a <= n; a++) {
        for (int b = a; a * a + b * b <= n; b++) {
            int rest = n - a * a - b * b;
            int c = (int) sqrt((double) rest);
            while (c * c > rest) c--;
            while ((c + 1) * (c + 1) <= rest) c++;
            if (c * c == rest && c >= b) {
                ways++;                              // viz: found
            }
        }
    }
    cout << ways << "\n";                           // viz: print
    return 0;
}
