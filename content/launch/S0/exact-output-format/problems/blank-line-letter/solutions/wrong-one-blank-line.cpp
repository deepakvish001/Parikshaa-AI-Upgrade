#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    cin >> name;
    cout << "Dear " << name << "," << "\n";
    cout << "\n";
    cout << "Your result is ready." << "\n";
    cout << "Principal" << "\n";   // the blank line before Principal is missing
    return 0;
}
