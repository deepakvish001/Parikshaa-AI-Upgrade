#include <bits/stdc++.h>
using namespace std;

// a holds size heights and has one free box at the end (a.size() == size + 1).
// Put x so that it becomes the p-th pot (p counts from 1), shifting the rest one box right.
// a is a reference (&): change it in place; main prints all size + 1 boxes.
void insertAt(vector<int>& a, int size, int p, int x) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);
    for (int i = 0; i < n; i++) cin >> a[i];
    int p, x;
    cin >> p >> x;
    insertAt(a, n, p, x);
    string out;
    for (int i = 0; i <= n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
