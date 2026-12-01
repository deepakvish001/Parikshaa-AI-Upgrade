#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    long long best_x = a;
    int best_s = -1;
    int s = 0;                    // made once, above the x loop: it keeps the steps of every earlier x
    for (long long x = a; x <= b; x++) {
        long long v = x;
        while (v != 1) {
            if (v % 2 == 0) v /= 2;
            else v = 3 * v + 1;
            s++;
        }
        if (s > best_s) {
            best_x = x;
            best_s = s;
        }
    }
    cout << best_x << " " << best_s << "\n";
    return 0;
}
