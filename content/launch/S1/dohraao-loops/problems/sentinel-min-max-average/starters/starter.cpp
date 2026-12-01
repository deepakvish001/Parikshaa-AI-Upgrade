#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x;           // the number just read: cin >> x reads the next one
    long long total = 0;   // the sum of the trips before 1000001 (it can pass 2^31 - 1)
    long long count = 0;   // how many trips came before 1000001
    long long lo, hi;      // the smallest and the biggest trip: start them from the first trip
    // The read loop is your job.

    // yahan likho: read the first trip and start lo and hi from it; then, while x is not 1000001, add x to total, count it, update lo and hi, and read the next x; print lo, hi and total / count with exactly 2 decimals
    // for 2 decimals: cout << fixed << setprecision(2) << (double) total / count

    return 0;
}
