#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long d, s;
    cin >> d >> s;                          // viz: read
    long long num = d * 60 * 2 + s;         // viz: scale
    long long mins = num / (2 * s);         // viz: divide
    cout << mins << "\n";                   // viz: print
    return 0;
}
