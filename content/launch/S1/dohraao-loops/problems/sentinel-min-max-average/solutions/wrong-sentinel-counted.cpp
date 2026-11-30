#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    long long x;
    long long total = 0, count = 0;
    long long lo = 1000001, hi = -1000001;
    do {
        cin >> x;
        total += x;              // the test comes after the work, so 1000001 is added and counted too
        count++;
        if (x < lo) lo = x;
        if (x > hi) hi = x;
    } while (x != 1000001);
    cout << lo << " " << hi << " " << fixed << setprecision(2) << (double) total / count << "\n";
    return 0;
}
