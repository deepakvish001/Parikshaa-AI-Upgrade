#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long m, r;
        cin >> n >> m >> r;
        long long bal = 0;  // up to 2 * 10^14 in size: an int would overflow
        int lucky = 0;
        for (int i = 0; i < n; i++) {
            long long d;
            cin >> d;
            bal += d;
            // In C++ bal % m is negative when bal is negative: add m and take % again.
            long long rem = ((bal % m) + m) % m;                                // viz: day
            if (rem == r) lucky++;
        }
        out += to_string(lucky);                                               // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
