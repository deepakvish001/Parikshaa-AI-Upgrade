#include <iostream>
using namespace std;

int main() {
    long long L;
    int n;
    cin >> L >> n;
    int count = 0;
    int total = 0;                // 32-bit: past 2147483647 it wraps to a negative number
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (total + x > L) {      // total + x is worked out as an int and overflows first
            break;
        }
        total += x;
        count++;
    }
    cout << count << " " << total << "\n";
    return 0;
}
