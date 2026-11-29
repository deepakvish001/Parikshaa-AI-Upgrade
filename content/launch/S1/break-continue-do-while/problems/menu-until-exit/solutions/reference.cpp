#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int choice;
    int orders = 0;
    int bill = 0;
    do {
        cin >> choice;                               // viz: read
        int price = 0;
        if (choice == 1) {
            price = 10;
        } else if (choice == 2) {
            price = 15;
        } else if (choice == 3) {
            price = 20;
        }
        if (price > 0) {
            orders++;
            bill += price;                           // viz: order
        }
    } while (choice != 0);
    cout << orders << " " << bill << "\n";           // viz: print
    return 0;
}
