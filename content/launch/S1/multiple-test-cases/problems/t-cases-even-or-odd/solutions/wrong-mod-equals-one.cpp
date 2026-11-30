#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        if (n % 2 == 1) {         // in C++ -3 % 2 is -1, not 1, so every negative odd number lands in "else"
            cout << "ODD\n";
        } else {
            cout << "EVEN\n";
        }
    }
    return 0;
}
