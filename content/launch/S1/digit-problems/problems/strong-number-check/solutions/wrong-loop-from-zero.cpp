#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int total = 0;
    int t = n;
    while (t > 0) {
        int d = t % 10;
        int fact = 1;
        for (int i = 0; i <= d; i++) {  // starts at 0: the first round multiplies by 0, so fact is always 0
            fact = fact * i;
        }
        total = total + fact;
        t = t / 10;
    }
    cout << (total == n ? "YES" : "NO") << "\n";
    return 0;
}
