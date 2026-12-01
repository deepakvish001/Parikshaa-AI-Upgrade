#include <iostream>
#include <string>
using namespace std;

int main() {
    int roll, marks;
    string name;
    cin >> roll >> name >> marks;
    cout << "| Roll | Name | Marks |" << "\n";
    cout << "|" << roll << "|" << name << "|" << marks << "|" << "\n";   // no space next to the pipes: |7|Ravi|88|
    return 0;
}
