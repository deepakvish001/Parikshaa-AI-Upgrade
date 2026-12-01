#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int total = 0;                       // int: passes 2^31 - 1 from n = 1861 on
    for (int i = 1; i <= n; i++) {
        total += i * i;
    }
    cout << total << "\n";
    return 0;
}
