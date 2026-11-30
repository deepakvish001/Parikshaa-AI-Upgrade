#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int count = 0;
    for (int x = 0; x <= n; x++) {   // starts at 0: 0 reversed is 0, so it is counted too
        int m = x;
        int rev = 0;
        while (m > 0) {
            rev = rev * 2 + m % 2;
            m /= 2;
        }
        if (rev == x) count++;
    }
    cout << count << "\n";
    return 0;
}
