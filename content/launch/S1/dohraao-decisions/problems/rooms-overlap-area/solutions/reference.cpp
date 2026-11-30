#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x1, y1, x2, y2, x3, y3, x4, y4;
    cin >> x1 >> y1 >> x2 >> y2 >> x3 >> y3 >> x4 >> y4;      // viz: read
    long long w = min(x2, x4) - max(x1, x3);                  // viz: width
    long long h = min(y2, y4) - max(y1, y3);                  // viz: height
    long long area = (w > 0 && h > 0) ? w * h : 0;            // viz: area
    cout << area << "\n";                                     // viz: print
    return 0;
}
