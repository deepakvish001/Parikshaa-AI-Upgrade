#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    long long total = 0;          // made once, before all the days: it is never set back to 0
    while (t--) {
        int n;
        cin >> n;
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            total += x;
        }
        cout << total << "\n";    // from day 2 on this carries the earlier days too
    }
    return 0;
}
