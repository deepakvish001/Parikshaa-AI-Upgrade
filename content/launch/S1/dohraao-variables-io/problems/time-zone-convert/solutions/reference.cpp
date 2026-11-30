#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int hh, mm, d;
    cin >> hh >> mm >> d;                                   // viz: read
    int x = hh * 60 + mm + d;                               // viz: total
    int y = ((x % 1440) + 1440) % 1440;                     // viz: wrap
    int nh = y / 60;
    int nm = y % 60;                                        // viz: split
    cout << setfill('0') << setw(2) << nh << ":" << setw(2) << nm << "\n";   // viz: print
    return 0;
}
