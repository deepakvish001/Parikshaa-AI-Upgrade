#include <iostream>
#include <string>
using namespace std;

int main() {
    string item;
    int p;
    cin >> item >> p;
    cout << "+----------------+" << "\n";
    cout << "| Chai Stall     |" << "\n";
    cout << "+----------------+" << "\n";
    cout << "Item:\t" << item << "\n";
    cout << "Total:\tRs. " << p << "/-" << "\n";
    cout << "Thank you, visit again!" << "\n";   // the double quotes were dropped because they end the string
    return 0;
}
