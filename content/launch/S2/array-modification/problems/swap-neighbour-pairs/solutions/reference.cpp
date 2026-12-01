#include <bits/stdc++.h>
using namespace std;

// Swap boxes 0 and 1, then 2 and 3, and so on, in place. With an odd length the last box stays.
void swapNeighbourPairs(vector<int>& a) {
    int n = a.size();
    for (int i = 0; i + 1 < n; i += 2) {
        int tmp = a[i];
        a[i] = a[i + 1];
        a[i + 1] = tmp;  // viz: swap
    }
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
    out += '\n';  // viz: print
    cout << out;
    return 0;
}
