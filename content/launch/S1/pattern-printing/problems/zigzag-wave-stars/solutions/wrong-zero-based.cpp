#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int r = 1; r <= 3; r++) {
        int last = -1;
        for (int j = 0; j < n; j++) {          // columns counted from 0, but the rule is for columns 1..n:
            int w;                             // every star lands 1 place to the left of where it belongs
            if (j % 4 == 2) w = 1;
            else if (j % 4 == 0) w = 3;
            else w = 2;
            if (w == r) last = j;
        }
        string row = "";
        for (int j = 0; j <= last; j++) {
            int w;
            if (j % 4 == 2) w = 1;
            else if (j % 4 == 0) w = 3;
            else w = 2;
            row += (w == r) ? '*' : ' ';
        }
        cout << row << "\n";
    }
    return 0;
}
