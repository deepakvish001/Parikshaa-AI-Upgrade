#include <bits/stdc++.h>
using namespace std;

// Remove the p-th fare (p counts from 1) by moving every later fare one box to the left.
// a is a reference (&): change it in place and return the new size;
// main prints the first newSize boxes.
int deleteAt(vector<int>& a, int size, int p) {
    // TODO: your code here
    return size;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int p;
    cin >> p;
    int newSize = deleteAt(a, n, p);
    string out;
    for (int i = 0; i < newSize; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
