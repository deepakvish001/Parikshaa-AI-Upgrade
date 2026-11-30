#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                         // viz: read
    const int LOW = -1000000001;                      // smaller than every allowed reading
    int first = LOW;
    int second = LOW;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;                                     // viz: take
        if (x > first) {
            second = first;
            first = x;                                // viz: top
        } else if (x < first && x > second) {
            second = x;                               // viz: runner
        }
    }
    if (second == LOW) {
        cout << "NONE" << "\n";
    } else {
        cout << second << "\n";                       // viz: print
    }
    return 0;
}
