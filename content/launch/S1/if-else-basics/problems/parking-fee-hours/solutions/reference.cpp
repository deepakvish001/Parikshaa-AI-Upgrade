#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;                               // viz: read
    int fee;
    if (m <= 60) {
        fee = 20;
    } else {
        int extra = m - 60;                 // viz: extra
        int hours = (extra + 59) / 60;      // viz: hours
        fee = 20 + hours * 10;              // viz: fee
    }
    cout << fee << "\n";                    // viz: print
    return 0;
}
