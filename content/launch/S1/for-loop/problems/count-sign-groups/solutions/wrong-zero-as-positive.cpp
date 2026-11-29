#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int pos = 0, neg = 0, zero = 0;
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;
        if (x >= 0) {            // >= also takes 0, so zero is counted as positive
            pos++;
        } else if (x < 0) {
            neg++;
        } else {
            zero++;
        }
    }
    cout << pos << " " << neg << " " << zero << "\n";
    return 0;
}
