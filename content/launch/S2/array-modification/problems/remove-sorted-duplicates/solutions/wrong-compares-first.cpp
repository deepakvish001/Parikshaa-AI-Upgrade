#include <bits/stdc++.h>
using namespace std;

// Wrong: compares every value with a[0], the first kept value, instead of the last kept
// value a[write - 1]. Repeats of any later value are all kept.
int removeDuplicates(vector<int>& a) {
    int write = 1;
    for (int read = 1; read < (int)a.size(); read++) {
        if (a[read] != a[0]) {
            a[write] = a[read];
            write++;
        }
    }
    return write;
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int m = removeDuplicates(a);
    cout << m << '\n';
    for (int i = 0; i < m; i++) cout << (i ? " " : "") << a[i];
    cout << '\n';
    return 0;
}
