#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int age;
    cin >> age >> name;   // wrong order: tries to read "Ritika" as a number, fails, age becomes 0
    cout << name << " is " << age << " years old\n";   // prints " is 0 years old"
    return 0;
}
