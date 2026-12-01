#include <bits/stdc++.h>
using namespace std;

// nxt and h are 1-based (index 0 unused); nxt[k] == 0 means kite k is the last one.
// Return gap[1..n] (gap[0] unused): for kite k, how many links ahead the first strictly higher
// kite is, or 0 if there is none.
vector<int> higherKiteGaps(int head, const vector<int>& nxt, const vector<int>& h) {
    // TODO: your code here
    return vector<int>(h.size(), 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
