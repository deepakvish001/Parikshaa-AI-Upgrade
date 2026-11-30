#include <iostream>
using namespace std;

int main() {
    int d1, d2;
    cin >> d1 >> d2;
    int count = 0;
    if (d2 >= d1) {
        // d < d2 by habit: the last day, d2, is never counted
        for (int d = d1; d < d2; d++) {
            count++;
        }
    } else {
        for (int d = d1; d <= 365; d++) {
            count++;
        }
        for (int d = 1; d <= d2; d++) {
            count++;
        }
    }
    cout << count << "\n";
    return 0;
}
