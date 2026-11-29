#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    getline(cin, name);   // line 1: the full name, spaces and all, is already read
    int age;
    cin >> age;           // line 2: the age now is already read

    // yahan likho: print the line <name> will be <age + 1> next year.

    return 0;
}
