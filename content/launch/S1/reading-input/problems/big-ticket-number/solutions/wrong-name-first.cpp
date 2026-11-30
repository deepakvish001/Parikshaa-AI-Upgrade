#include <iostream>
#include <string>
using namespace std;

int main() {
    long long ticket;
    string name;
    cin >> name >> ticket;   // wrong order: name gets the digits, the number read fails on the name
    cout << name << " holds ticket " << ticket << "\n";   // prints "<digits> holds ticket 0"
    return 0;
}
