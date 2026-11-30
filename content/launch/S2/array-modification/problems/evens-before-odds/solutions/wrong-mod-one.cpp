#include <bits/stdc++.h>
using namespace std;

// Wrong: picks the odd values with x % 2 == 1. In C++ -3 % 2 is -1, so negative odd
// values are neither "even" nor "odd" here and they are lost.
vector<int> evensFirst(const vector<int>& a) {
    vector<int> b;
    for (int x : a) if (x % 2 == 0) b.push_back(x);
    for (int x : a) if (x % 2 == 1) b.push_back(x);
    return b;
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> b = evensFirst(a);
    for (size_t i = 0; i < b.size(); i++) cout << (i ? " " : "") << b[i];
    cout << '\n';
    return 0;
}
