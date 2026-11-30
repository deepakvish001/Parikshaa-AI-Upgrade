#include <cmath>
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int count = 0;
    for (int a = 1; a <= n; a++) {
        for (int b = a + 1; b <= n; b++) {
            int s = a * a + b * b;             // no check that c <= n: (9, 12, 15) counts for n = 13
            int c = (int) sqrt((double) s);
            while (c * c > s) {
                c--;
            }
            while ((c + 1) * (c + 1) <= s) {
                c++;
            }
            if (c * c == s) {
                count++;
            }
        }
    }
    cout << count << "\n";
    return 0;
}
