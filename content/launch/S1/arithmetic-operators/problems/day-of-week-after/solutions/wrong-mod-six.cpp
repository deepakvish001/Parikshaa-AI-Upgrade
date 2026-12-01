#include <iostream>
using namespace std;

int main() {
    int d, n;
    cin >> d >> n;
    cout << (d + n) % 6 << "\n";   // "the last day is 6" - but a week has 7 days
    return 0;
}
