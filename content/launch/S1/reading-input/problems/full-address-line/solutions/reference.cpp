#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string address;
    getline(cin, address);                        // viz: read-line
    string label = "Deliver to: " + address;      // viz: build
    cout << label << "\n";                        // viz: print
    return 0;
}
