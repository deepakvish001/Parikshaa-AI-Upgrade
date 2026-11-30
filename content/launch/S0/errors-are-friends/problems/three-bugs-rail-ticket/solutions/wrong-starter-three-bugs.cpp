#include <iostream>
#include <string>
using namespace std;

int main() {
    string name, coach;
    int train;
    cin >> name >> train >> coach;
    cout << "DEBUG name=" << name << " train=" << train << " coach=" << coach << "\n";   // bug 1: debug line on cout
    cout << "Passenger: " << name << "\n";
    cout << "Train: " << coach << "\n";   // bug 2: coach and train swapped
    cout << "Coch: " << train << "\n";    // bug 3: misspelt label
    return 0;
}
