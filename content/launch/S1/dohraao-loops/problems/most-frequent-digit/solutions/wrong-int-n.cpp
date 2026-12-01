#include <iostream>
using namespace std;

int main() {
    int n;                        // 32 bits: a ticket above 2147483647 cannot be read into it
    cin >> n;
    int best_d = 0, best_c = -1;
    for (int d = 0; d <= 9; d++) {
        int m = n;
        int c = 0;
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
