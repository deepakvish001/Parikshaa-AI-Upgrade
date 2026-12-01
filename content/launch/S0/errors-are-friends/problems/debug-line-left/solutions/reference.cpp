#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int length, width;
    cin >> length >> width;                                             // viz: read
    string line = "Plot: " + to_string(length) + " by " + to_string(width);   // viz: build
    cout << line << "\n";                                               // viz: print
    return 0;
}
