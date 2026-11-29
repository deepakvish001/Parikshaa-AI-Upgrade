#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string title;
    getline(cin, title);                                  // viz: title
    int year;
    cin >> year;                                          // viz: year
    string card = title + " (" + to_string(year) + ")";   // viz: build
    cout << card << "\n";                                 // viz: print
    return 0;
}
