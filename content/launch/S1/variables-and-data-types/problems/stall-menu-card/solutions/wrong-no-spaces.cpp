#include <iostream>
#include <string>
using namespace std;

int main() {
    string item;
    int price;
    char kind;
    cin >> item >> price >> kind;
    cout << item << "|Rs " << price << "|" << kind << "\n";   // no spaces around |
    return 0;
}
