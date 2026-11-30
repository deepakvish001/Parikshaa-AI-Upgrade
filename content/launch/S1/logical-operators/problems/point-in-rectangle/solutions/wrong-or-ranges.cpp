#include <iostream>
using namespace std;

int main() {
    int x1, y1, x2, y2, px, py;
    cin >> x1 >> y1 >> x2 >> y2 >> px >> py;
    bool in_x = x1 <= px && px <= x2;
    bool in_y = y1 <= py && py <= y2;
    if (!(in_x || in_y)) {     // || instead of &&: a point right of the plot but at its height gets in
        cout << "OUTSIDE\n";
    } else {
        if (px == x1 || px == x2 || py == y1 || py == y2) {
            cout << "BORDER\n";
        } else {
            cout << "INSIDE\n";
        }
    }
    return 0;
}
