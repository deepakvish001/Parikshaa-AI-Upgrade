#include <bits/stdc++.h>
using namespace std;

// Look at every pair of neighbours. The jump is the size of the change, so a drop counts too.
// A jump can reach 4000000000, so it is a long long, not an int.
long long biggestJump(const vector<long long>& a) {
    int n = a.size();
    long long best = 0;
    for (int i = 1; i < n; i++) {
        long long d = a[i] - a[i - 1];
        if (d < 0) d = -d;
        if (d > best) {  // viz: jump
            best = d;  // viz: record
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << biggestJump(a) << '\n';
    return 0;
}
