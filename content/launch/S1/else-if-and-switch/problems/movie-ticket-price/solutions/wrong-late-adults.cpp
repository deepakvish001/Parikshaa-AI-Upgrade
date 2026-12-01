#include <iostream>
using namespace std;

int main() {
    int age, d, h;
    cin >> age >> d >> h;
    int price;
    if (age < 12) {
        price = 100;
    } else if (age >= 60) {
        price = 120;
    } else {
        price = (d == 6 || d == 7) ? 200 : 150;
        if (h >= 22) {            // the late-show discount sits inside the adult rung, so children and seniors miss it
            price = price - 30;
        }
    }
    cout << price << "\n";
    return 0;
}
