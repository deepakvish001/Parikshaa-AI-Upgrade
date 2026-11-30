#include <bits/stdc++.h>
using namespace std;

// Remove every copy of x in place, keeping the order. Returns the new size.
int removeAll(vector<int>& a, int x) {
    int write = 0;                       // next box to keep a value in
    for (int read = 0; read < (int)a.size(); read++)
        if (a[read] != x) a[write++] = a[read];
    return write;
}

int main() {
    vector<int> a = {3, 0, 7, 0, 0, 5, 9};
    int size = removeAll(a, 0);
    cout << "size " << size << ":";
    for (int i = 0; i < size; i++) cout << ' ' << a[i];
    cout << '\n';
    return 0;
}
