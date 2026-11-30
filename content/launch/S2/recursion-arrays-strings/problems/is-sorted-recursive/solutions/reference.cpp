#include <bits/stdc++.h>
using namespace std;

// a is passed by const reference: no copy, only the index i moves.
int firstDrop(const vector<long long>& a, int i) {
    // Base case: fewer than two values from i on, so no pair is left to compare.
    if (i + 1 >= (int)a.size()) {
        return -1;  // viz: done
    }
    long long left = a[i];
    long long right = a[i + 1];  // viz: compare
    // Base case: the pair (i, i + 1) goes down. It is the first, because every earlier pair was fine.
    if (left > right) {
        return i;  // viz: drop
    }
    // Equal neighbours are fine (non-decreasing). Leap of faith: check the pairs from i + 1 on.
    return firstDrop(a, i + 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto& v : a) cin >> v;
        int d = firstDrop(a, 0);
        string line = (d == -1) ? "SORTED" : to_string(d);
        out += line + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
