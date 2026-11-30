#include <iostream>
#include <string>
using namespace std;

int main() {
    string address;
    cin >> address;   // a word read: stops at the first space, so only "Flat" is read
    cout << "Deliver to: " << address << "\n";
    return 0;
}
