#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name, coach;
    int train;
    cin >> name >> train >> coach;              // viz: read
    cout << "Passenger: " << name << "\n";      // viz: passenger
    cout << "Train: " << train << "\n";         // viz: train
    cout << "Coach: " << coach << "\n";         // viz: coach
    return 0;
}
