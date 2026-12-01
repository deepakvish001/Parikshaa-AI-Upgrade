#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long cur = 0;
    long long best = 0;               // 0 means "an empty block": not allowed here
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        cur = cur + x;
        if (cur < 0) cur = 0;         // drops a negative block and keeps an empty one
        if (cur > best) best = cur;
    }
    cout << best << "\n";
    return 0;
}
