#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int age;
    cin >> name;      // stops at the first space: only the first word
    cin >> age;       // meets the second word, fails, and age becomes 0
    cout << name << " will be " << age + 1 << " next year.\n";
    return 0;
}
