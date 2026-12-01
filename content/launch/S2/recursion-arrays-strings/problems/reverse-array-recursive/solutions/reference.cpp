#include <bits/stdc++.h>
using namespace std;

// Reverse a in place. i is the left index of the next pair, j its mirror.
// The vector goes by reference, so every call changes the same array.
void reverseFrom(vector<long long>& a, int i) {
    int j = (int)a.size() - 1 - i;
    // Base case: the indexes met (odd n) or crossed (even n). Nothing is left to swap.
    if (i >= j) {
        return;  // viz: base
    }
    long long tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;  // viz: swap
    // Leap of faith: reverseFrom(a, i + 1) reverses the middle part a[i + 1 .. j - 1].
    reverseFrom(a, i + 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    reverseFrom(a, 0);
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(a[k]);
    }
    out += '\n';  // viz: print
    cout << out;
    return 0;
}
