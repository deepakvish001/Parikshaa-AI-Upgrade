#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long total = 0;
    int count = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x < 0) {
            break;              // break instead of continue: everything after the first refund is lost
        }
        total += x;
        count++;
    }
    cout << total << " " << count << "\n";
    return 0;
}
