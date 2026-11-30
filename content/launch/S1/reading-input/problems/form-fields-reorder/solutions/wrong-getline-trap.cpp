#include <iostream>
#include <string>
using namespace std;

int main() {
    string city, name;
    int pin;
    cin >> city >> pin;
    getline(cin, name);   // reads the empty rest of the PIN line, not the name
    cout << name << ", " << city << " - " << pin << "\n";
    return 0;
}
