#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int x1, y1, x2, y2, px, py;
    cin >> x1 >> y1 >> x2 >> y2;
    cin >> px >> py;                                          // viz: read
    bool in_x = x1 <= px && px <= x2;                         // viz: in-x
    bool in_y = y1 <= py && py <= y2;                         // viz: in-y
    string ans;
    if (!(in_x && in_y)) {
        ans = "OUTSIDE";
    } else {
        bool on_side = px == x1 || px == x2 || py == y1 || py == y2;   // viz: side
        if (on_side) {
            ans = "BORDER";
        } else {
            ans = "INSIDE";                                   // viz: pick
        }
    }
    cout << ans << "\n";                                      // viz: print
    return 0;
}
