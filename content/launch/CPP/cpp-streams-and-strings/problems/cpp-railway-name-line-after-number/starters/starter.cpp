#include <iostream>
#include <limits>
#include <string>
using namespace std;

// Write the function here.
void readPassenger(istream& in, int& seat, string& name) {
    // TODO: your code here
}

int main() {
    int n, empty = 0;
    cin >> n;
    for (int i = 0; i < n; i++) {
        int seat = 0;
        string name;
        readPassenger(cin, seat, name);
        if (name.empty()) empty++;
        cout << seat << " [" << name << "] " << name.size() << '\n';
    }
    cout << "empty " << empty << '\n';
    return 0;
}
