#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int r = 1; r <= 3; r++) {
        int last = 0;
        for (int j = 1; j <= n; j++) {
            int w;
            if (j % 4 == 2) w = 1;
            else if (j % 4 == 0) w = 3;
            else w = 2;
            if (w == r) last = j;
        }
        string row = "";                      // viz: last
        for (int j = 1; j <= last; j++) {
            int w;
            if (j % 4 == 2) w = 1;
            else if (j % 4 == 0) w = 3;
            else w = 2;
            if (w == r) row += '*';
            else row += ' ';
        }
        cout << row << "\n";                  // viz: row
    }
    return 0;
}
