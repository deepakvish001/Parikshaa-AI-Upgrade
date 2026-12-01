#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    int f;
    cin >> name >> f;                          // viz: read
    cout << "Student: " << name << "\n";       // viz: label
    cout << "Fee: Rs. " << f << "\n";          // viz: fee
    return 0;
}
