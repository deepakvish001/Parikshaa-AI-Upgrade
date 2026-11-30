#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, r, c;
    cin >> n >> r >> c;                                           // viz: read
    int rows = 1 + (r > 1 ? 1 : 0) + (r < n ? 1 : 0);             // viz: rows
    int cols = 1 + (c > 1 ? 1 : 0) + (c < n ? 1 : 0);             // viz: cols
    int moves = rows * cols - 1;                                  // viz: moves
    cout << moves << "\n";                                        // viz: print
    return 0;
}
