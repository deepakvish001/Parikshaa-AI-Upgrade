#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string city, name;
    int pin;
    cin >> city;                                                 // viz: read-city
    cin >> pin;                                                  // viz: read-pin
    getline(cin >> ws, name);                                    // viz: read-name
    string slip = name + ", " + city + " - " + to_string(pin);   // viz: build
    cout << slip << "\n";                                        // viz: print
    return 0;
}
