#include <iomanip>
#include <iostream>
#include <string>
using namespace std;

// Write the function here.
void printTicket(const string& name, int seat, double fare) {
    // TODO: your code here
}

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        string name;
        int seat;
        double fare;
        cin >> name >> seat >> fare;
        printTicket(name, seat, fare);
    }
    cout << "tickets " << n << '\n';
    return 0;
}
