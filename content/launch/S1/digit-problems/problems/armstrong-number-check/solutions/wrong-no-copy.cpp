#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int k = 0;
    while (n > 0) {                 // wrong: counts the digits on n itself, so n is 0 after this loop
        k++;
        n = n / 10;
    }
    long long total = 0;
    while (n > 0) {                 // n is already 0: this loop never runs, total stays 0
        long long d = n % 10;
        long long p = 1;
        for (int i = 0; i < k; i++) {
            p = p * d;
        }
        total = total + p;
        n = n / 10;
    }
    if (total == n) {               // 0 == 0: every number gets YES
        cout << "YES\n";
    } else {
        cout << "NO\n";
    }
    return 0;
}
