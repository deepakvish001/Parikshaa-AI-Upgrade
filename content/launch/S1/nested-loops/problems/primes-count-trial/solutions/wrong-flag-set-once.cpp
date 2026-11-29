#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int count = 0;
    bool isPrime = true;               // set once, before the outer loop
    for (int x = 2; x <= n; x++) {
        for (int d = 2; d * d <= x; d++) {
            if (x % d == 0) {
                isPrime = false;       // after 4, it stays false for every later x
                break;
            }
        }
        if (isPrime) {
            count++;
        }
    }
    cout << count << "\n";
    return 0;
}
