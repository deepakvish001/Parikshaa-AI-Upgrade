#include <bits/stdc++.h>
using namespace std;

// Rotate left by k with a new array: the value at index i goes to index (i - k + n) % n.
vector<int> rotateLeft(const vector<int>& a, long long k) {
    int n = a.size();
    k %= n;                       // rotating by n changes nothing
    vector<int> b(n);
    for (int i = 0; i < n; i++) b[(i - k + n) % n] = a[i];
    return b;
}

void printAll(const vector<int>& a) {
    for (int i = 0; i < (int)a.size(); i++) cout << (i ? " " : "") << a[i];
    cout << '\n';
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5};
    printAll(rotateLeft(a, 1));
    printAll(rotateLeft(a, 2));
    printAll(rotateLeft(a, 1000000000007LL));
    return 0;
}
