#include <bits/stdc++.h>
using namespace std;

// a is passed by reference: no copy is made, only the index i changes.
int firstIndex(const vector<long long>& a, int i, long long x) {
    // Base case 1: we walked past the end, so x is not in the array.
    if (i == (int)a.size()) {
        return -1;  // viz: miss
    }
    long long here = a[i];  // viz: look
    // Base case 2: found at i. It is the first one, because 0..i-1 were already checked.
    if (here == x) {
        return i;  // viz: found
    }
    // Leap of faith: firstIndex(a, i + 1, x) finds the first x in a[i+1..].
    return firstIndex(a, i + 1, x);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        int answer = firstIndex(a, 0, x);
        out += to_string(answer) + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
