#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int x;
    cin >> x;                           // viz: read
    string label;
    int total;
    if (x >= 499) {                     // viz: check
        label = "FREE";
        total = x;
    } else {
        label = "FEE 40";
        total = x + 40;                 // at most 498 + 40, fits easily in int
    }
    cout << label << "\n";              // viz: label
    cout << total << "\n";              // viz: total
    return 0;
}
