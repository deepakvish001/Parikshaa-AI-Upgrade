#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int total = 0;
    do {
        switch (n % 10) {
            case 1: total += 2; break;
            case 7: total += 3; break;
            case 4: total += 4; break;
            case 2: case 3: case 5: total += 5; break;
            case 8: total += 7; break;
            default: total += 6;
        }
        n /= 10;  // viz: add
    } while (n > 0);
    cout << total << '\n';
    return 0;
}
