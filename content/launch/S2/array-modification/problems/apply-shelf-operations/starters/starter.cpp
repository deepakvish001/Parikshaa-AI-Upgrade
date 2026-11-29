#include <bits/stdc++.h>
using namespace std;

// Put x so that it becomes value number p (p counts from 1). Shift the values from
// the end to make a hole, then return the new size.
int insertAt(vector<int>& a, int size, int p, int x) {
    // TODO: your code here
    return size;
}

// Remove value number p (p counts from 1). Shift the values after it one box left,
// then return the new size.
int deleteAt(vector<int>& a, int size, int p) {
    // TODO: your code here
    return size;
}

// Reverse only the boxes in use: a[0] to a[size - 1].
void reverseShelf(vector<int>& a, int size) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n + q);
    for (int i = 0; i < n; i++) cin >> a[i];
    int size = n;
    int p = 0, x = 0;
    for (int t = 0; t < q; t++) {
        char op;
        cin >> op;
        if (op == 'I') {
            cin >> p >> x;
            size = insertAt(a, size, p, x);
        } else if (op == 'D') {
            cin >> p;
            size = deleteAt(a, size, p);
        } else {
            reverseShelf(a, size);
        }
    }
    string out;
    for (int i = 0; i < size; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
