#include <bits/stdc++.h>
using namespace std;

long long bestOffers(int n, int k, const vector<int>& gain, const vector<int>& rest) {
    vector<long long> used(n + 1, 0), freeRow(n + 1, 0);
    for (int round = 0; round < k; round++) {
        vector<long long> newUsed(n + 1, 0), newFree(n + 1, 0);
        for (int i = n - 1; i >= 0; i--) {
            int later = i + rest[i] + 1;
            if (later > n) later = n;
            long long a = gain[i] + used[later];
            long long b = gain[i] + max(freeRow[later], used[i + 1]);
            newUsed[i] = max(a, newUsed[i + 1]);
            newFree[i] = max(b, newFree[i + 1]);  // viz: day
        }
        used = newUsed;
        freeRow = newFree;
    }
    return freeRow[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> gain(n), rest(n);
    for (int& x : gain) cin >> x;
    for (int& x : rest) cin >> x;
    cout << bestOffers(n, k, gain, rest) << '\n';
    return 0;
}
