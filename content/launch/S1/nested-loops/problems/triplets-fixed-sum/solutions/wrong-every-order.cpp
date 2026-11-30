#include <iostream>
using namespace std;

int main() {
    int n, s;
    cin >> n >> s;
    int count = 0;
    for (int a = 1; a <= n; a++) {
        for (int b = 1; b <= n; b++) {            // b starts at 1, not a + 1
            int c = s - a - b;
            if (c >= 1 && c <= n && a != b && b != c && a != c) {
                count++;                           // the same 3 crates are counted in all 6 orders
            }
        }
    }
    cout << count << "\n";
    return 0;
}
