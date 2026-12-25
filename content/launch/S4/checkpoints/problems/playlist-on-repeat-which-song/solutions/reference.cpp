#include <bits/stdc++.h>
using namespace std;

// d[0..n-1] are the song lengths. Return the song number (1..n).
int songAt(int n, const vector<int>& d, long long t) {
    long long total = 0;
    for (int x : d) total += x;
    long long r = (t - 1) % total;
    int i = 0;
    while (r >= d[i]) {
        r -= d[i];  // viz: skip
        i++;
    }
    return i + 1;
}

int main() {
    int n;
    long long t;
    cin >> n >> t;
    vector<int> d(n);
    for (int& x : d) cin >> x;
    cout << songAt(n, d, t) << '\n';
    return 0;
}
