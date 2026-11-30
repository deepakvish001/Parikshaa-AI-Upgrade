#include <bits/stdc++.h>
using namespace std;

// Wrong: deletes each x by shifting the rest one box left, inside a for loop that still does
// i++. After a shift, the next value sits in box i, but i moves past it, so of two x in a
// row only the first is removed.
int removeAll(vector<int>& a, int x) {
    int size = a.size();
    for (int i = 0; i < size; i++) {
        if (a[i] == x) {
            for (int j = i; j < size - 1; j++) a[j] = a[j + 1];
            size--;
        }
    }
    return size;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x;
    cin >> n >> x;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int m = removeAll(a, x);
    string out = to_string(m) + "\n";
    for (int i = 0; i < m; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
