#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int steps = 0;
    while (n != 6174) {
        int big = 0;
        for (int d = 9; d >= 0; d--) {
            int c = 0;
            int m = n;
            while (m > 0) {           // stops at the last real digit: 0999 is seen as 999, its 0 is lost
                if (m % 10 == d) c++;
                m /= 10;
            }
            for (int j = 0; j < c; j++) big = big * 10 + d;
        }
        int small = 0;
        for (int d = 0; d <= 9; d++) {
            int c = 0;
            int m = n;
            while (m > 0) {
                if (m % 10 == d) c++;
                m /= 10;
            }
            for (int j = 0; j < c; j++) small = small * 10 + d;
        }
        n = big - small;
        steps++;
    }
    cout << steps << "\n";
    return 0;
}
