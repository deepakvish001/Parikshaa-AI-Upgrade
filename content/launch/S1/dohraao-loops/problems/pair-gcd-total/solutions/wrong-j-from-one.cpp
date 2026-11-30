#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {      // should start at i + 1: now (2, 1) comes with (1, 2), and (3, 3) is in too
            int a = i;
            int b = j;
            while (b != 0) {
                int r = a % b;
                a = b;
                b = r;
            }
            total += a;
        }
    }
    cout << total << "\n";
    return 0;
}
