#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int count = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {          // j from 1: (2, 3) and (3, 2) are both counted, and (1, 1) too
            int a = i, b = j;
            while (b != 0) {
                int r = a % b;
                a = b;
                b = r;
            }
            if (a == 1) {
                count++;
            }
        }
    }
    cout << count << "\n";
    return 0;
}
