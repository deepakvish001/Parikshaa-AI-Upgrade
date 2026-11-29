#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long m = n + 1;
    bool isPrime = true;             // set only once, before the outer loop
    while (true) {
        for (long long d = 2; d * d <= m; d++) {
            if (m % d == 0) {
                isPrime = false;     // once false, it stays false for every later m
                break;
            }
        }
        if (isPrime) {
            break;
        }
        m++;
    }
    cout << m << "\n";
    return 0;
}
