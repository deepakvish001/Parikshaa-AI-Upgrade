#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(2 * n), b(2 * n);   // costs of student i to centre A and to centre B
    for (int i = 0; i < 2 * n; i++) cin >> a[i] >> b[i];
    long long total = 0;
    // TODO: send exactly n students to each centre with the least total cost
    cout << total << '\n';
    return 0;
}
