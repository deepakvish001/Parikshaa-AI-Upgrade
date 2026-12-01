#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int roll, room;
    cin >> name >> roll >> room;
    cout << "Name: " << name << "\n";
    cout << "Roll: " << room << "\n";   // the room number is printed on the Roll line
    cout << "Room: " << roll << "\n";   // and the roll number on the Room line
    return 0;
}
