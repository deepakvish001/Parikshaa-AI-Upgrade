#include <bits/stdc++.h>
using namespace std;

// How many times does x appear in a[i..n-1]?
int countFrom(const vector<int>& a, int i, int x) {
    if (i == (int)a.size()) return 0;
    return (a[i] == x ? 1 : 0) + countFrom(a, i + 1, x);
}

int main() {
    int n, x;
    cin >> n >> x;
    vector<int> a(n);
    for (auto& v : a) cin >> v;
    cout << countFrom(a, 0, x) << '\n';
    return 0;
}
