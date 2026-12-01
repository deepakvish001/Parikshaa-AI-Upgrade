#include <iostream>
using namespace std;

int main() {
    int m;
    cin >> m;
    cout << (m + 29) / 60 << "\n";     // mixes up the ceil trick: exactly 30 extra minutes stays down
    return 0;
}
