#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r;
    cin >> r;                          // viz: room
    string name;
    getline(cin >> ws, name);          // viz: name
    int n;
    cin >> n;                          // viz: nights
    string line = "Room " + to_string(r) + ": " + name + " for " + to_string(n) + " nights";   // viz: build
    cout << line << "\n";              // viz: print
    return 0;
}
