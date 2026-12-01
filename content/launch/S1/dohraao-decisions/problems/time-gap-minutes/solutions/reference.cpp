#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h1, m1, h2, m2;
    cin >> h1 >> m1 >> h2 >> m2;                         // viz: read
    int start = h1 * 60 + m1;                            // viz: start
    int end = h2 * 60 + m2;                              // viz: end
    if (end <= start) {                                  // viz: wrap
        end = end + 1440;
    }
    int gap = end - start;                               // viz: gap
    cout << gap << "\n";                                 // viz: print
    return 0;
}
