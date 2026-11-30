#include <iostream>
#include <string>
using namespace std;

int main() {
    string name, coach;
    int train;
    cin >> name >> train >> coach;   // the name, the train number and the coach are already read

    // this runs, but gives a Wrong Answer: find and fix the 3 bugs
    cout << "DEBUG name=" << name << " train=" << train << " coach=" << coach << "\n";
    cout << "Passenger: " << name << "\n";
    cout << "Train: " << coach << "\n";
    cout << "Coch: " << train << "\n";

    return 0;
}
