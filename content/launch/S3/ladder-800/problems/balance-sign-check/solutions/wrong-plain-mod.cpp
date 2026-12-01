#include <bits/stdc++.h>
using namespace std;

// 64-bit balance, right loop, but tests "bal % m == r". In C++ -2 % 5 is -2, not 3,
// so every lucky day with a negative balance is missed.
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
        long long bal = 0;
        int lucky = 0;
        for (int i = 0; i < n; i++) {
            long long d;
            cin >> d;
            bal += d;
            if (bal % m == r) lucky++;
        }
        out += to_string(lucky) + "\n";
    }
    cout << out;
    return 0;
}
