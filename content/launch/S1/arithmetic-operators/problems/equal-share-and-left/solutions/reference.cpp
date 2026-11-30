#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int s, k;
    cin >> s >> k;                          // viz: read
    int share = s / k;                      // viz: share
    int left = s % k;                       // viz: left
    cout << share << " " << left << "\n";   // viz: print
    return 0;
}
