#include <iostream>
using namespace std;

int main() {
    long long a, L;
    cin >> a >> L;
    int k = 0;          // counts the multiplications, but p already starts as a^1
    long long p = a;
    while (p <= L / a) {
        p = p * a;
        k++;
    }
    if (p <= L) {
        k++;
    }
    cout << k << "\n";
    return 0;
}
