#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int steps = 1;            // counts the starting number as a step: every answer is 1 too big
    while (n != 1 && n != 4) {
        int s = 0;
        int m = n;
        while (m > 0) {
            int d = m % 10;
            s += d * d;
            m /= 10;
        }
        n = s;
        steps++;
    }
    if (n == 1) cout << "HAPPY " << steps << "\n";
    else cout << "SAD " << steps << "\n";
    return 0;
}
