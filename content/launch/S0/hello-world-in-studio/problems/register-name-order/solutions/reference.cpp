#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string first, surname;
    cin >> first >> surname;                       // viz: read
    string reg = surname + ", " + first;           // viz: register
    string full = first + " " + surname;           // viz: full
    cout << reg << "\n";                           // viz: print-register
    cout << full << "\n";                          // viz: print-full
    return 0;
}
