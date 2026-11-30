#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long ticket;                                  // up to 10^15: needs 64 bits
    string name;
    cin >> ticket;                                     // viz: read-ticket
    cin >> name;                                       // viz: read-name
    string line = name + " holds ticket " + to_string(ticket);   // viz: build
    cout << line << "\n";                              // viz: print
    return 0;
}
