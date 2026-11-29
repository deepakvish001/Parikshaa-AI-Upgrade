#include <iostream>
#include <string>
using namespace std;

int main() {
    int shelf;
    string title;
    cin >> shelf;           // stops just before the newline at the end of line 1
    getline(cin, title);    // reads the rest of line 1, which is empty: title = ""
    cout << "Shelf " << shelf << ": " << title << "\n";   // prints "Shelf 12: " with no title
    return 0;
}
