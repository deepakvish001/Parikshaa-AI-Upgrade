#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    cin >> n;   // the next ticket number on the roll, n, is already read (ticket 000042 is read as 42)

    // yahan likho: from m = n upward, split m into m / 1000 and m % 1000, compare their digit sums, stop at the first lucky m; print it as exactly 6 digits with leading zeros

    return 0;
}
