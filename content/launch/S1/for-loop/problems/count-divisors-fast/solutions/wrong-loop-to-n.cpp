#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int count = 0;
    for (long long i = 1; i <= n; i++) {     // up to n: correct, but 10^12 rounds is far too slow
        if (n % i == 0) {
            count++;
        }
    }
    cout << count << "\n";
    return 0;
}
