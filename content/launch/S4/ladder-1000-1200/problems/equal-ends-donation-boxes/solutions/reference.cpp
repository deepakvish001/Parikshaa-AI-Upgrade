#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // front = boxes taken from box 1, back = boxes taken from box n.
    // Totals reach about 10^14, so long long.
    int front = 0, back = 0;
    long long fsum = 0, bsum = 0, best = 0;
    while (true) {
        if (fsum == bsum) {
            best = fsum;  // viz: fair
        }
        if (front + back == n) break;  // every box is taken: the teams have met
        if (fsum <= bsum) {
            fsum += a[front];
            front++;  // viz: front
        } else {
            back++;
            bsum += a[n - back];  // viz: back
        }
    }
    cout << best << "\n";
    return 0;
}
