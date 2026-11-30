#include <bits/stdc++.h>
using namespace std;

// Returns a new reversed vector; the input is not touched.
vector<int> reversedCopy(const vector<int>& a) {
    vector<int> b(a.size());
    for (int i = 0; i < (int)a.size(); i++) b[i] = a[a.size() - 1 - i];
    return b;
}

int main() {
    vector<int> a = {4, 1, 9};
    vector<int> b = reversedCopy(a);
    cout << "a " << a[0] << ' ' << a[1] << ' ' << a[2] << '\n';
    cout << "b " << b[0] << ' ' << b[1] << ' ' << b[2] << '\n';
    vector<int> c = a;      // C++: a real copy
    c[0] = 100;
    cout << "a[0] " << a[0] << ", c[0] " << c[0] << '\n';
    return 0;
}
