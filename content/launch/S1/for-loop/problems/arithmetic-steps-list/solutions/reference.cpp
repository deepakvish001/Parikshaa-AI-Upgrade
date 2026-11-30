#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, d;
    int c;
    cin >> a >> d >> c;                                    // viz: read
    long long term = a;                                    // viz: start
    for (int i = 1; i <= c; i++) {
        if (i > 1) cout << ' ';
        cout << term;                                      // viz: keep
        term += d;
    }
    cout << "\n";                                          // viz: print
    return 0;
}
