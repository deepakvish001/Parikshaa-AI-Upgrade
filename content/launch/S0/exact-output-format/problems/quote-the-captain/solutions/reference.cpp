#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    cin >> name;                                       // viz: read
    string line = name + " said \"We will win\"";      // viz: build
    cout << line << "\n";                              // viz: print
    return 0;
}
