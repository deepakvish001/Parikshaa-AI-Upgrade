#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    cin >> name;                              // viz: read
    string line = "Good morning, " + name;    // viz: build
    cout << line << "\n";                     // viz: first
    cout << "Your class starts at 9\n";       // viz: second
    return 0;
}
