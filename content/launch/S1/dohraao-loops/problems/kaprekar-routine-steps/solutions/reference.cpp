#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;                                  // viz: read
    int steps = 0;
    while (n != 6174) {
        int big = 0;
        for (int d = 9; d >= 0; d--) {         // digits from 9 down to 0
            int c = 0;                         // how many of the 4 digits are d
            int m = n;
            for (int i = 0; i < 4; i++) {      // always 4 digits, so leading zeros count too
                if (m % 10 == d) c++;
                m /= 10;
            }
            for (int j = 0; j < c; j++) big = big * 10 + d;
        }
        int small = 0;
        for (int d = 0; d <= 9; d++) {         // digits from 0 up to 9
            int c = 0;
            int m = n;
            for (int i = 0; i < 4; i++) {
                if (m % 10 == d) c++;
                m /= 10;
            }
            for (int j = 0; j < c; j++) small = small * 10 + d;
        }
        n = big - small;
        steps++;                               // viz: step
    }
    cout << steps << "\n";                     // viz: answer
    return 0;
}
