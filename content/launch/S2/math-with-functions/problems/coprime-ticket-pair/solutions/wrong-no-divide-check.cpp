#include <bits/stdc++.h>
using namespace std;

// Wrong: thinks "friendly" means "neither number divides the other".
// 4 and 6 share the factor 2 but neither divides the other, so it says YES.
bool isFriendly(long long a, long long b) {
    return a % b != 0 && b % a != 0;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        cout << (isFriendly(a, b) ? "YES" : "NO") << '\n';
    }
    return 0;
}
