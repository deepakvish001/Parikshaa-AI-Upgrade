#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                                          // viz: read
    string line = "Token " + to_string(t) + ", please come to counter 1.";  // viz: build
    cout << line << "\n";                                              // viz: print
    return 0;
}
