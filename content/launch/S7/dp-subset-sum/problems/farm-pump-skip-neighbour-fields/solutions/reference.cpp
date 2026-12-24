#include <bits/stdc++.h>
using namespace std;

// Return the largest total at most t with no two neighbouring fields.
int mostWater(int n, int t, const vector<int>& w) {
    bitset<20001> before, last;
    before[0] = 1;
    last[0] = 1;
    for (int x : w) {
        bitset<20001> now = last | (before << x);
        before = last, last = now;  // viz: field
    }
    int best = t;
    while (!last[best]) best--;
    return best;
}

int main() {
    int n, t;
    cin >> n >> t;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << mostWater(n, t, w) << '\n';
    return 0;
}
