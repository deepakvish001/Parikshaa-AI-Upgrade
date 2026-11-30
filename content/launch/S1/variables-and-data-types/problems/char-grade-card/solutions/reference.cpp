#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    char grade;
    cin >> name >> grade;                         // viz: read
    string line = name + " got grade " + grade;   // viz: build
    cout << line << "\n";                         // viz: print
    return 0;
}
