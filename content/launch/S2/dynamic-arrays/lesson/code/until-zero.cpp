#include <bits/stdc++.h>
using namespace std;

int main() {
    // Read numbers until a 0. We do not know how many will come.
    vector<int> v;
    int x;
    while (cin >> x && x != 0) v.push_back(x);
    long long sum = 0;
    for (int y : v) sum += y;
    cout << v.size() << " numbers, sum " << sum << '\n';
    // Print them in reverse: now that we have them all, this is easy.
    for (int i = (int)v.size() - 1; i >= 0; i--) cout << v[i] << (i ? " " : "\n");
    return 0;
}
