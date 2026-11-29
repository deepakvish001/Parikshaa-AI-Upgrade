#include <iostream>
#include <string>
using namespace std;

int main() {
    int h, m;
    cin >> h >> m;
    int h12 = h % 12;
    if (h12 == 0) {
        h12 = 12;
    }
    string part;
    if (h <= 12) {             // 12 o'clock in the day is already PM
        part = "AM";
    } else {
        part = "PM";
    }
    if (h12 < 10) {
        cout << "0";
    }
    cout << h12 << ":";
    if (m < 10) {
        cout << "0";
    }
    cout << m << " " << part << "\n";
    return 0;
}
