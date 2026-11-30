#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int age;
    cin >> name >> age;
    cout << "You are " << age << " today." << "\n";       // the age line is printed first
    cout << "Happy Birthday, " << name << "!" << "\n";
    return 0;
}
