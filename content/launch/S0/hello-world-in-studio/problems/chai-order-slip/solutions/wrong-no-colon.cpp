#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int cups;
    cin >> name >> cups;
    cout << "Order for " << name << "\n";   // the colon after "for" is missing
    cout << "Cups: " << cups << "\n";
    cout << "Thank you!" << "\n";
    return 0;
}
