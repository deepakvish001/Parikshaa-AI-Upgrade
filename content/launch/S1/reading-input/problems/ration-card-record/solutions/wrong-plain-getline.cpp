#include <iostream>
#include <string>
using namespace std;

int main() {
    int f;
    long long c;
    string name, village;
    cin >> f >> c;             // stops just before the newline at the end of line 1
    getline(cin, name);        // reads the empty rest of line 1: name is ""
    cin >> village;            // reads the first word of the name instead of the village
    cout << "Card " << c << "\n";
    cout << "Head: " << name << ", " << village << "\n";
    cout << "Members: " << f << "\n";
    return 0;
}
