#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0;        // up to 500000500000: needs 64 bits
    int i = 1;                  // viz: start
    while (i <= n) {
        total += i;             // viz: add
        i++;                    // viz: next
    }
    cout << total << "\n";      // viz: print
    return 0;
}
