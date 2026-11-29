#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long W, H, s;
    cin >> W >> H >> s;                     // viz: read
    long long cols = (W + s - 1) / s;       // viz: cols
    long long rows = (H + s - 1) / s;       // viz: rows
    long long total = cols * rows;          // viz: total
    cout << total << "\n";                  // viz: print
    return 0;
}
