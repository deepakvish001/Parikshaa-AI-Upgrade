#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string item;
    int qty, price;
    cin >> item >> qty >> price;                                               // viz: read
    string header = "Item\tQty\tPrice";                                        // viz: header
    string row = item + "\t" + to_string(qty) + "\t" + to_string(price);       // viz: row
    cout << header << "\n";
    cout << row << "\n";                                                       // viz: print
    return 0;
}
