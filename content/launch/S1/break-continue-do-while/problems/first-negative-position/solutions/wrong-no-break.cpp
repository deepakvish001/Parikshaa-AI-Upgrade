#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int pos = -1;
    for (int day = 1; day <= n; day++) {
        int x;
        cin >> x;
        if (x < 0) {
            pos = day;        // no break: every later loss overwrites pos
        }
    }
    cout << pos << "\n";
    return 0;
}
