#include <iostream>
#include <string>
using namespace std;

int main() {
    string red, blue;
    cin >> red >> blue;
    red = blue;    // the old red name is lost here
    blue = red;    // so blue just gets its own name back
    cout << "Red: " << red << "\n";
    cout << "Blue: " << blue << "\n";
    return 0;
}
