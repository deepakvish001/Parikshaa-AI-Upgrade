#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int hh, mm, d;
    cin >> hh >> mm >> d;
    int x = hh * 60 + mm + d;
    int y = x % 1440;                       // negative when x is negative: -195 % 1440 is -195
    cout << setfill('0') << setw(2) << y / 60 << ":" << setw(2) << y % 60 << "\n";
    return 0;
}
