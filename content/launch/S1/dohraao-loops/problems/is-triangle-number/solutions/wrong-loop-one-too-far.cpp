#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long k = 0;
    long long total = 0;
    while (total <= n) {          // <= keeps going after total reaches n: one row too many
        k++;
        total += k;
    }
    if (total - k == n) {         // undoes the extra row in the check...
        cout << "YES " << k << "\n";   // ...but prints k, which is one more than the rows used
    } else {
        cout << "NO\n";
    }
    return 0;
}
