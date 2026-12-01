#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long p, c, q;
    cin >> p >> c >> q;                                     // viz: read
    long long units = c - p;                                // viz: units
    long long t = units * q;                                // viz: paise
    long long rupees = t / 100;
    long long paise = t % 100;                              // viz: split
    cout << rupees << "." << setw(2) << setfill('0') << paise << "\n";   // viz: print
    return 0;
}
