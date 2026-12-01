#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    long long C, a, b;
    cin >> C >> a >> b;
    long long T = (C + a - 1) / a;     // forgets that b litres leave every minute
    cout << T << "\n";
    cout << T / 60 << ":" << setw(2) << setfill('0') << T % 60 << "\n";
    return 0;
}
