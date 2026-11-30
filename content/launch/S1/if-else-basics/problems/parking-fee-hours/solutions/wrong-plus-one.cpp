#include <iostream>
using namespace std;

int main() {
    int m;
    cin >> m;
    int fee;
    if (m <= 60) {
        fee = 20;
    } else {
        int hours = (m - 60) / 60 + 1;   // one hour too many when the extra time is an exact hour
        fee = 20 + hours * 10;
    }
    cout << fee << "\n";
    return 0;
}
