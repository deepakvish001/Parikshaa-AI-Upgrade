#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    cin >> name;                                  // viz: read
    cout << "Welcome to Parikshaa Studio\n";      // viz: first
    string line = "Happy coding, " + name + "!";  // viz: build
    cout << line << "\n";                         // viz: second
    return 0;
}
