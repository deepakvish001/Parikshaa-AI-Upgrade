#include <bits/stdc++.h>
using namespace std;

// a[i] is the number of wheelchairs on floor i. Return the number of winning first moves.
int winningMoves(int n, int k, const vector<int>& a) {
    int x = 0;
    for (int i = 0; i < n; i++)
        if ((i / k) % 2 == 1) x ^= a[i];  // viz: floor
    if (x == 0) return 0;
    int moves = 0;
    for (int i = k; i < n; i++) {
        if ((i / k) % 2 == 1) {
            if ((a[i] ^ x) < a[i]) moves++;
        } else {
            long long t = (long long)(a[i - k] ^ x) - a[i - k];
            if (t >= 1 && t <= a[i]) moves++;
        }
    }
    return moves;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << winningMoves(n, k, a) << '\n';
    return 0;
}
