#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    const int LOW = -1000000001;
    int first = LOW;
    int second = LOW;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x >= first) {          // >= : a 2nd copy of the top reading pushes the top down to second
            second = first;
            first = x;
        } else if (x > second) {
            second = x;
        }
    }
    if (second == LOW) {
        cout << "NONE" << "\n";
    } else {
        cout << second << "\n";
    }
    return 0;
}
