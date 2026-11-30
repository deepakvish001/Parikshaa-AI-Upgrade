#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string red, blue;
    cin >> red >> blue;                   // viz: read
    string temp = red;                    // viz: keep
    red = blue;                           // viz: move
    blue = temp;                          // viz: back
    cout << "Red: " << red << "\n";
    cout << "Blue: " << blue << "\n";     // viz: print
    return 0;
}
