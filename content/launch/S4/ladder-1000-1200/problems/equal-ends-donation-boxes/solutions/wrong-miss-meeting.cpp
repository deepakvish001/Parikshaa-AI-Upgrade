#include <bits/stdc++.h>
using namespace std;

// Mistake: checks "equal?" only before a move, inside while (front + back < n). After the last
// move every box is taken; that final state is never checked, so a fair split that uses the
// whole row is lost. On 1 3 1 1 4 it prints 4 instead of 5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    int front = 0, back = 0;
    long long fsum = 0, bsum = 0, best = 0;
    while (front + back < n) {
        if (fsum == bsum) best = fsum;
        if (fsum <= bsum) {
            fsum += a[front];
            front++;
        } else {
            back++;
            bsum += a[n - back];
        }
    }
    cout << best << "\n";
    return 0;
}
