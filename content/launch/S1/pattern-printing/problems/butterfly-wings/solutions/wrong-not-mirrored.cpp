#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // prints the top half twice in the same order, so the bottom wing is not flipped
    for (int half = 1; half <= 2; half++) {
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) cout << '*';
            for (int j = 0; j < 2 * (n - i); j++) cout << ' ';
            for (int j = 0; j < i; j++) cout << '*';
            cout << "\n";
        }
    }
    return 0;
}
