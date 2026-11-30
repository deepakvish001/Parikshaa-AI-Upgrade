#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                                 // viz: read
    int best_d = 0, best_c = -1;
    for (int d = 0; d <= 9; d++) {
        long long m = n;
        int c = 0;                            // viz: copy
        do {
            if (m % 10 == d) c++;
            m /= 10;
        } while (m > 0);
        if (c > best_c) {
            best_d = d;
            best_c = c;                       // viz: better
        }
    }
    cout << best_d << " " << best_c << "\n";  // viz: print
    return 0;
}
