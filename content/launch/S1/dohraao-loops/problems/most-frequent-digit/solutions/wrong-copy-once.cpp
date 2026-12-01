#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long m = n;              // the copy is made once, before the digit loop
    int best_d = 0, best_c = -1;
    for (int d = 0; d <= 9; d++) {
        int c = 0;                // c is reset, but m is not: after d = 0 it is already 0
        do {
            if (m % 10 == d) c++;
            m /= 10;
        } while (m > 0);
        if (c > best_c) {
            best_d = d;
            best_c = c;
        }
    }
    cout << best_d << " " << best_c << "\n";
    return 0;
}
