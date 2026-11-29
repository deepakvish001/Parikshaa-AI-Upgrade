#include <iostream>
using namespace std;

int main() {
    int m;
    cin >> m;
    cout << m / 60 << "\n";     // only full hours: 2 hours 30 minutes becomes 2, not 3
    return 0;
}
