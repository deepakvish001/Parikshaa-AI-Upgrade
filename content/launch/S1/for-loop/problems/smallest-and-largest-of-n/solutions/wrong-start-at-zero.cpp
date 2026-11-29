#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int small = 0, big = 0;              // starts like a total: 0 is not one of the values
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;
        if (x < small) small = x;
        if (x > big) big = x;
    }
    cout << small << " " << big << "\n";
    return 0;
}
