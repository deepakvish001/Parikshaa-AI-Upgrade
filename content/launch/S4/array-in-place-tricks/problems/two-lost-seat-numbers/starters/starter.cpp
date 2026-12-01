#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> b(n - 2);   // the n - 2 seats on the chart
    for (int i = 0; i < n - 2; i++) cin >> b[i];
    int p = 0, q = 0;   // TODO: the 2 lost seats, p < q
    cout << p << ' ' << q << '\n';
    return 0;
}
