#include <bits/stdc++.h>
using namespace std;

// Bug: lets i, j and k run over every position, only asking that they differ.
// So the hamper {i, j, k} is counted once for each of its 6 orders.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    long long count = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            for (int k = 0; k < n; k++)
                if (i != j && j != k && i != k && a[i] + a[j] + a[k] == t) count++;
    cout << count << '\n';
    return 0;
}
