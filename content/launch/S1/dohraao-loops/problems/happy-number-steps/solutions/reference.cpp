#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;                                  // viz: read
    int steps = 0;
    while (n != 1 && n != 4) {
        int s = 0;                             // a fresh sum for every step
        int m = n;                             // take the digits of a copy
        while (m > 0) {
            int d = m % 10;
            s += d * d;
            m /= 10;
        }
        n = s;
        steps++;                               // viz: step
    }
    string word;
    if (n == 1) word = "HAPPY";
    else word = "SAD";
    cout << word << " " << steps << "\n";      // viz: answer
    return 0;
}
