#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    char grade;
    cin >> name >> grade;
    cout << name << " got grade " << (int)grade << "\n";   // prints the code of the letter, like 66 for B
    return 0;
}
