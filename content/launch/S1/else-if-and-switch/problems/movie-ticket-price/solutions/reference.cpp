#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int age, d, h;
    cin >> age >> d >> h;                                              // viz: read
    int price;
    if (age < 12) {
        price = 100;
    } else if (age >= 60) {
        price = 120;                                                   // viz: base
    } else {
        price = (d == 6 || d == 7) ? 200 : 150;
    }
    if (h >= 22) {
        price = price - 30;                                            // viz: late
    }
    cout << price << "\n";                                             // viz: print
    return 0;
}
