#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r;
    cin >> r;                                           // viz: read
    string line = "Roll " + to_string(r) + ": Present"; // viz: build
    cout << line << "\n";                               // viz: print
    return 0;
}
