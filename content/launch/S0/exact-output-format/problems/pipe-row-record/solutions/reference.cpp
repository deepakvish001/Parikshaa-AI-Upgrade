#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int roll, marks;
    string name;
    cin >> roll >> name >> marks;                                                       // viz: read
    string header = "| Roll | Name | Marks |";                                          // viz: header
    string row = "| " + to_string(roll) + " | " + name + " | " + to_string(marks) + " |";   // viz: row
    cout << header << "\n";
    cout << row << "\n";                                                                // viz: print
    return 0;
}
