#include <bits/stdc++.h>
using namespace std;

// Every pair i < j once: n * (n - 1) / 2 checks, about 4.5 * 10^6 for n = 3000.
// Strictly greater: equal tokens are not out of order.
long long outOfOrder(const vector<int>& a) {
    long long total = 0;
    int n = a.size();
    for (int i = 0; i < n; i++) {
        int ai = a[i];                     // viz: pick
        for (int j = i + 1; j < n; j++) {
            if (ai > a[j]) {
                total++;                   // viz: hit
            }
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    long long answer = outOfOrder(a);      // viz: answer
    cout << answer << '\n';
    return 0;
}
