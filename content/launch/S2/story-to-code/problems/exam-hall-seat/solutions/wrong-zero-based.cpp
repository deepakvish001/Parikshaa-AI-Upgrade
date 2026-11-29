#include <bits/stdc++.h>
using namespace std;

// Wrong: does the arithmetic as if roll numbers started at 0 (roll / s and roll % s, no - 1),
// so the last student of a hall, roll s, is sent to seat 1 of the next hall.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long h, s;
    int q;
    cin >> h >> s >> q;
    for (int i = 0; i < q; i++) {
        long long roll;
        cin >> roll;
        cout << roll / s + 1 << ' ' << roll % s + 1 << '\n';
    }
    return 0;
}
