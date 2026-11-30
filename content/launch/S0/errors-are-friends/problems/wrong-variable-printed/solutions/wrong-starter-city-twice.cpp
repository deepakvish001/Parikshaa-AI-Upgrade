#include <iostream>
#include <string>
using namespace std;

int main() {
    string city;
    int pin;
    cin >> city;   // the city is already read
    cin >> pin;    // the PIN code is already read

    // this runs, but gives a Wrong Answer: find and fix the bug
    cout << "City: " << city << "\n";
    cout << "PIN: " << city << "\n";

    return 0;
}
