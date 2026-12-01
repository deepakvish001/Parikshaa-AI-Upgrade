#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, m, k;
    cin >> h >> m >> k;                     // viz: read
    int total = h * 60 + m + k;             // viz: total
    int nh = total / 60 % 24;               // viz: hour
    int nm = total % 60;                    // viz: minute
    cout << nh << " " << nm << "\n";        // viz: print
    return 0;
}
