#include <iostream>
using namespace std;

int main() {
    int a, b, c, d;
    cin >> a >> b >> c >> d;
    if (a < d && c < b) {      // < drops the shared end point: [1, 5] and [5, 9] give NO
        cout << "YES\n";
    } else {
        cout << "NO\n";
    }
    return 0;
}
