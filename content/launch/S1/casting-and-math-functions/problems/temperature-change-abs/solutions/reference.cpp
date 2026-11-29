#include <iostream>
#include <cstdlib>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, e;
    cin >> m >> e;                          // viz: read
    int change = abs(e - m);                // viz: change
    int low = min(m, e);                    // viz: low
    cout << change << " " << low << "\n";   // viz: print
    return 0;
}
