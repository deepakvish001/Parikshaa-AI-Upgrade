#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    long long p, c, q;
    cin >> p >> c >> q;
    int t = (c - p) * q;                    // the total paise squeezed into an int
    cout << t / 100 << "." << setw(2) << setfill('0') << t % 100 << "\n";
    return 0;
}
