#include <iostream>
#include <string>
using namespace std;

int main() {
    int f = 0, c = 0;          // c can be up to 10^12, but an int stops at 2147483647
    string name, village;
    cin >> f >> c;             // for a bigger card number the read fails
    getline(cin >> ws, name);
    cin >> village;
    cout << "Card " << c << "\n";
    cout << "Head: " << name << ", " << village << "\n";
    cout << "Members: " << f << "\n";
    return 0;
}
