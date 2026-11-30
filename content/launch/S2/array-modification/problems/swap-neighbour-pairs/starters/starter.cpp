#include <bits/stdc++.h>
using namespace std;

// Swap boxes 0 and 1, then 2 and 3, and so on, in place. With an odd length the last box stays.
// a is a reference (&) to main's vector: change it, return nothing.
void swapNeighbourPairs(vector<int>& a) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    swapNeighbourPairs(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
