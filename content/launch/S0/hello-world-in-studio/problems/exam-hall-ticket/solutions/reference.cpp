#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    int roll, room;
    cin >> name >> roll >> room;               // viz: read
    cout << "Name: " << name << "\n";          // viz: name-line
    cout << "Roll: " << roll << "\n";          // viz: roll-line
    cout << "Room: " << room << "\n";          // viz: room-line
    return 0;
}
