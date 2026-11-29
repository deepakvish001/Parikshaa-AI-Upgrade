#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long total = 0;
    int sign = -1;               // starts negative, so move 1 goes back instead of forward
    for (int i = 1; i <= n; i++) {
        total += sign * i;
        sign = -sign;
    }
    cout << total << "\n";
    return 0;
}
