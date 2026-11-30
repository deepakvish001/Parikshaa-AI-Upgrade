#include <iostream>
using namespace std;

int main() {
    long long d, s;
    cin >> d >> s;
    cout << d * 60 / s << "\n";     // cuts the decimals: 85.71 becomes 85, it never rounds up
    return 0;
}
