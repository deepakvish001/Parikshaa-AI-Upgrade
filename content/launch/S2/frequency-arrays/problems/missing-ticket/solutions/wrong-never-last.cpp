#include <bits/stdc++.h>
using namespace std;

// Wrong: marks the tickets in a seen array, but the search walks only 1 to n - 1
// ("there are n - 1 tickets"). When ticket n is the lost one, nothing is found and it prints 0.
long long findMissing(int n, const vector<int>& tickets) {
    vector<int> seen(n + 1, 0);
    for (int x : tickets) seen[x] = 1;
    for (int t = 1; t <= n - 1; t++) {
        if (seen[t] == 0) return t;
    }
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> tickets(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> tickets[i];
    cout << findMissing(n, tickets) << '\n';
    return 0;
}
