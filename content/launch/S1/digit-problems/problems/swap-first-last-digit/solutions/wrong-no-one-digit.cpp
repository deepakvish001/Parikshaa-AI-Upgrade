#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int k = 0;
    long long t = n;
    while (t > 0) {
        k++;
        t = t / 10;
    }
    long long p = 1;
    for (int i = 1; i < k; i++) p = p * 10;
    long long first = n / p;
    long long last = n % 10;
    long long middle = (n % p) / 10;
    // no case for 1 digit: then p = 1, first = last = n, and the formula gives n + n
    cout << last * p + middle * 10 + first << "\n";
    return 0;
}
