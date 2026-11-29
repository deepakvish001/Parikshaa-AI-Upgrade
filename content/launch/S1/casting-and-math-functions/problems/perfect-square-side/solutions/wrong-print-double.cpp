#include <iostream>
#include <cmath>
using namespace std;

int main() {
    long long a;
    cin >> a;
    cout << sqrt((double) a) << "\n";     // prints a double: 10^12 gives 1e+06 instead of 1000000
    return 0;
}
