#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r1, r2, r3, r4;
    cin >> r1 >> r2 >> r3 >> r4;                                   // viz: read
    string line = to_string(r1) + ", " + to_string(r2) + ", " + to_string(r3) + ", " + to_string(r4);   // viz: build
    cout << line << "\n";                                         // viz: print
    return 0;
}
