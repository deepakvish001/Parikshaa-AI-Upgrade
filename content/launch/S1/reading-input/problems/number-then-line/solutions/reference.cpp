#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int shelf;
    string title;
    cin >> shelf;                                      // viz: read-shelf
    getline(cin >> ws, title);                         // viz: read-title
    string line = "Shelf " + to_string(shelf) + ": " + title;   // viz: build
    cout << line << "\n";                              // viz: print
    return 0;
}
