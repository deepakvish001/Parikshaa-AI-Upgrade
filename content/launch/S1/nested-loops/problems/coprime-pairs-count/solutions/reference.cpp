#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                        // viz: read
    int count = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            int a = i, b = j;
            while (b != 0) {
                int r = a % b;
                a = b;
                b = r;
            }
            if (a == 1) {
                count++;                             // viz: coprime
            }
        }
    }
    cout << count << "\n";                          // viz: print
    return 0;
}
