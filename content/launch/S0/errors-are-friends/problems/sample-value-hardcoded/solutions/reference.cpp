#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int b;
    cin >> b;                                                // viz: read
    string line = "Bus " + to_string(b) + " is leaving now."; // viz: build
    cout << line << "\n";                                    // viz: print
    return 0;
}
