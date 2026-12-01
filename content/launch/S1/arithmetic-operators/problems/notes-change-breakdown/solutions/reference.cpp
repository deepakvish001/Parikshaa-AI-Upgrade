#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a;
    cin >> a;                                                               // viz: read
    int n500 = a / 500;
    int r1 = a % 500;                                                       // viz: fives
    int n200 = r1 / 200;
    int r2 = r1 % 200;                                                      // viz: twos
    int n100 = r2 / 100;
    int left = r2 % 100;                                                    // viz: ones
    cout << n500 << " " << n200 << " " << n100 << " " << left << "\n";     // viz: print
    return 0;
}
