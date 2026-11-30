#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                     // viz: read-t
    while (t--) {
        long long n, a, b;                        // 3 * a and the cost pass 2^31 - 1
        cin >> n >> a >> b;                       // viz: read-case
        long long pack = min(b, 3 * a);           // viz: pack
        long long cost = (n / 3) * pack + (n % 3) * a;
        cout << cost << "\n";                     // viz: answer
    }
    return 0;
}
