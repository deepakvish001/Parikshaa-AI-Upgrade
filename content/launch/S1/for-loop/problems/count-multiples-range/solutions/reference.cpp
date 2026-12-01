#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, k;
    cin >> a >> b >> k;                                  // viz: read
    int count = 0;                                       // viz: start
    for (int i = a; i <= b; i++) {
        if (i % k == 0) {
            count++;                                     // viz: hit
        }
    }
    cout << count << "\n";                               // viz: print
    return 0;
}
