#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int pos = -1;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x < 0) {
            pos = i;          // i starts at 0, so day 4 is printed as 3
            break;
        }
    }
    cout << pos << "\n";
    return 0;
}
