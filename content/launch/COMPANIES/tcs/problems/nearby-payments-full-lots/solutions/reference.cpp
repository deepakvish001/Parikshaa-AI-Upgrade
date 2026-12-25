#include <bits/stdc++.h>
using namespace std;

long long countPairs(int n, int w, int d, const vector<int>& amount) {
    vector<int> seen(d, 0);
    long long total = 0;
    for (int j = 0; j < n; j++) {
        if (j > w) seen[amount[j - w - 1] % d]--;
        int r = amount[j] % d;
        int need = (d - r) % d;
        total += seen[need];  // viz: pay
        seen[r]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w, d;
    cin >> n >> w >> d;
    vector<int> amount(n);
    for (int& x : amount) cin >> x;
    cout << countPairs(n, w, d, amount) << '\n';
    return 0;
}
