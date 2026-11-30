#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    int age;
    cin >> name;                                  // viz: read-name
    cin >> age;                                   // viz: read-age
    string line = name + " is " + to_string(age) + " years old";   // viz: build
    cout << line << "\n";                         // viz: print
    return 0;
}
