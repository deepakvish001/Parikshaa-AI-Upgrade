#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    cin >> a >> b;                          // viz: read
    int low = min(a, b);                    // viz: small
    int high = max(a, b);                   // viz: large
    cout << low << " " << high << "\n";    // viz: print
    return 0;
}
