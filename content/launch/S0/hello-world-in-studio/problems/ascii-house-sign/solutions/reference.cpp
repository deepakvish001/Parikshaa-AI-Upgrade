#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h;
    cin >> h;                                         // viz: read
    cout << "   /\\" << "\n";                        // viz: roof
    cout << "  /  \\" << "\n";
    cout << " /    \\" << "\n";
    cout << "/______\\" << "\n";                     // viz: base
    string row = "| " + to_string(h) + "  |";         // viz: row
    cout << row << "\n";                              // viz: print-row
    cout << "|______|" << "\n";                       // viz: floor
    return 0;
}
