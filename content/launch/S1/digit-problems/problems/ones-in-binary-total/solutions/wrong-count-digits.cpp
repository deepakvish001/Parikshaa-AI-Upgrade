#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int ones = 0;
    for (int i = 1; i <= n; i++) {
        int t = i;
        while (t > 0) {
            ones = ones + 1;        // counts every binary digit, the 0s too, not only the 1s
            t = t / 2;
        }
    }
    cout << ones << "\n";
    return 0;
}
