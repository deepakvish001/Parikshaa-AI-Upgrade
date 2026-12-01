#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    cin >> n >> s;                                   // viz: read
    int count = 0;
    for (int a = 1; a <= n; a++) {
        for (int b = a + 1; b <= n; b++) {
            int c = s - a - b;
            if (c > b && c <= n) {
                count++;                             // viz: count
            }
        }
    }
    cout << count << "\n";                           // viz: print
    return 0;
}
