#include <iostream>
#include <string>
using namespace std;

int main() {
    string item;
    int qty, price;
    cin >> item >> qty >> price;
    cout << "Item\tQty\tPrice\n";
    cout << item << "\t" << qty << price << "\n";   // the tab between qty and price is missing: 12 and 450 become 12450
    return 0;
}
