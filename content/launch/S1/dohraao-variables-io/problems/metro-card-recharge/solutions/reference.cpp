#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long b;
    int k, r;
    cin >> b >> k >> r;                    // viz: read
    long long added = 1LL * k * r;         // viz: added
    long long total = b + added;           // viz: total
    cout << total << "\n";                 // viz: print
    return 0;
}
