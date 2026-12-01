#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string city;
    int pin;
    cin >> city;                              // viz: city
    cin >> pin;                               // viz: pin
    cout << "City: " << city << "\n";         // viz: first
    cout << "PIN: " << pin << "\n";           // viz: second
    return 0;
}
