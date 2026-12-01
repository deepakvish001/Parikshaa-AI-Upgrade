#include <bits/stdc++.h>
using namespace std;

// tickets holds n - 1 different numbers from 1 to n. Return the one that is missing.
long long findMissing(int n, const vector<int>& tickets) {
    // TODO: your code here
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
