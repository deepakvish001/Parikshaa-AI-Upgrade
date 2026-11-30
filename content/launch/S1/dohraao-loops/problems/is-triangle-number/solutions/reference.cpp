#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;                                // viz: read
    long long k = 0;
    long long total = 0;
    while (total < n) {
        k++;
        total += k;                          // viz: add
    }
    if (total == n) {
        cout << "YES " << k << "\n";         // viz: yes
    } else {
        cout << "NO\n";                      // viz: no
    }
    return 0;
}
