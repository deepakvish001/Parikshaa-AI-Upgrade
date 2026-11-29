#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    int count = 0;
    for (int i = a; i <= b; i++) {
        int t = i;
        int rev = 0;
        while (t > 0) {
            rev = rev * 10 + t % 10;
            t = t / 10;
        }
        if (rev == t) {             // t is 0 after the loop: compares with 0, so nothing is counted
            count++;
        }
    }
    cout << count << "\n";
    return 0;
}
