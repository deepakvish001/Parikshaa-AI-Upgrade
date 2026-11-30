#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    cin >> a >> b;                            // viz: read
    long long best_x = a;
    int best_s = -1;
    for (long long x = a; x <= b; x++) {
        long long v = x;
        int s = 0;                            // viz: start
        while (v != 1) {
            if (v % 2 == 0) v /= 2;
            else v = 3 * v + 1;
            s++;
        }
        if (s > best_s) {
            best_x = x;
            best_s = s;                       // viz: better
        }
    }
    cout << best_x << " " << best_s << "\n";  // viz: print
    return 0;
}
