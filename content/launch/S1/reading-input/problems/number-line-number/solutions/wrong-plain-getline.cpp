#include <iostream>
#include <string>
using namespace std;

int main() {
    int r = 0, n = 0;
    string name;
    cin >> r;              // stops just before the newline at the end of line 1
    getline(cin, name);    // reads the empty rest of line 1: name is ""
    cin >> n;              // now meets the first word of the name, fails, n stays 0
    cout << "Room " << r << ": " << name << " for " << n << " nights\n";
    return 0;
}
