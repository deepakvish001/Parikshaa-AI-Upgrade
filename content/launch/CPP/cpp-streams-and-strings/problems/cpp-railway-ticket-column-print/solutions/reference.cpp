#include <iomanip>
#include <iostream>
#include <string>
using namespace std;

// Write the function here.
void printTicket(const string& name, int seat, double fare) {
    cout << left << setfill('.') << setw(10) << name << '|';
    cout << right << setfill('0') << setw(4) << seat << '|';
    cout << setfill('*') << setw(9) << fixed << setprecision(2) << fare << '\n';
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
