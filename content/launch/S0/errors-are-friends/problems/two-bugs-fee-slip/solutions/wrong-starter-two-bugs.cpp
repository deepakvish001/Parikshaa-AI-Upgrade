#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int f;
    cin >> name >> f;
    cout << "Studnet: " << name << "\n";   // bug 1: the label is misspelt
    cout << "Fee: Rs." << f << "\n";       // bug 2: no space after Rs.
    return 0;
}
