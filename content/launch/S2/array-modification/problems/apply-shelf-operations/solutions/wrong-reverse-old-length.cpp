#include <bits/stdc++.h>
using namespace std;

int insertAt(vector<int>& a, int size, int p, int x) {
    for (int i = size; i > p - 1; i--) a[i] = a[i - 1];
    a[p - 1] = x;
    return size + 1;
}

int deleteAt(vector<int>& a, int size, int p) {
    for (int i = p - 1; i < size - 1; i++) a[i] = a[i + 1];
    return size - 1;
}

// Wrong: "R" reverses the first n boxes, the length at the start, instead of the current
// size. After inserts it misses the new values; after deletes it pulls old boxes back in.
void reverseShelf(vector<int>& a, int n) {
    int left = 0, right = n - 1;
    while (left < right) {
        swap(a[left], a[right]);
        left++;
        right--;
    }
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> a(n + q);
    for (int i = 0; i < n; i++) cin >> a[i];
    int size = n;
    for (int t = 0; t < q; t++) {
        char op;
        cin >> op;
        if (op == 'I') {
            int p, x;
            cin >> p >> x;
            size = insertAt(a, size, p, x);
        } else if (op == 'D') {
            int p;
            cin >> p;
            size = deleteAt(a, size, p);
        } else {
            reverseShelf(a, n);
        }
    }
    for (int i = 0; i < size; i++) cout << (i ? " " : "") << a[i];
    cout << '\n';
    return 0;
}
