#include <iostream>
using namespace std;

int main() {
    int choice;
    int orders = 0;
    int bill = 0;
    do {
        cin >> choice;
        if (choice == 1) {
            bill += 10;
        } else if (choice == 2) {
            bill += 15;
        } else if (choice == 3) {
            bill += 20;
        } else if (choice != 0) {
            continue;           // skips the invalid choices ...
        }
        orders++;               // ... but the 0 falls through and is counted as an order
    } while (choice != 0);
    cout << orders << " " << bill << "\n";
    return 0;
}
