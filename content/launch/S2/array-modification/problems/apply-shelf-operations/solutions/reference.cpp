#include <bits/stdc++.h>
using namespace std;

// Put x so that it becomes value number p (1-based). Shift from the end to make a hole.
int insertAt(vector<int>& a, int size, int p, int x) {
    for (int i = size; i > p - 1; i--) a[i] = a[i - 1];
    a[p - 1] = x;
    return size + 1;
}

// Remove value number p (1-based). Shift the values after it one box to the left.
int deleteAt(vector<int>& a, int size, int p) {
    for (int i = p - 1; i < size - 1; i++) a[i] = a[i + 1];
    return size - 1;
}

// Reverse only the boxes in use: a[0..size - 1].
void reverseShelf(vector<int>& a, int size) {
    int left = 0, right = size - 1;
    while (left < right) {
        swap(a[left], a[right]);
        left++;
        right--;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n + q);
    for (int i = 0; i < n; i++) cin >> a[i];
    int size = n;  // viz: start
    int p = 0, x = 0;
    for (int t = 0; t < q; t++) {
        char op;
        cin >> op;
        if (op == 'I') {
            cin >> p >> x;
            size = insertAt(a, size, p, x);  // viz: insert
        } else if (op == 'D') {
            cin >> p;
            size = deleteAt(a, size, p);  // viz: delete
        } else {
            reverseShelf(a, size);  // viz: reverse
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
