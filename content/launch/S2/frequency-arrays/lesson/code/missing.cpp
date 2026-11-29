#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;                          // the tickets should be 1..n, but one is missing
    vector<int> seen(n + 1, 0);
    long long sum = 0;
    for (int i = 0; i < n - 1; i++) {
        int x;
        cin >> x;
        seen[x] = 1;
        sum += x;
    }
    int missingByCount = -1;
    for (int v = 1; v <= n; v++)
        if (!seen[v]) missingByCount = v;
    long long missingBySum = 1LL * n * (n + 1) / 2 - sum;   // 1 + 2 + ... + n minus what we saw
    cout << missingByCount << ' ' << missingBySum << '\n';
    return 0;
}
