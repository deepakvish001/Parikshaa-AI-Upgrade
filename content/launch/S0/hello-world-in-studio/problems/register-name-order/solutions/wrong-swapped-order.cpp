#include <iostream>
#include <string>
using namespace std;

int main() {
    string first, surname;
    cin >> first >> surname;
    cout << first << ", " << surname << "\n";   // register line uses the variables in the wrong order
    cout << first << " " << surname << "\n";
    return 0;
}
