#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    double product = (double) a * b;   // a double keeps only about 15 to 16 digits
    cout << product << "\n";           // and prints big values like 1.21933e+17
    return 0;
}
