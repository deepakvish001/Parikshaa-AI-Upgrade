#include <bits/stdc++.h>
using namespace std;

vector<long long> v;
vector<int> nx;

// The chain is at most 10^5 runners, so this is at most 100001 frames deep.
// Each frame is small, and 10^5 of them fit in the usual 8 MB C++ stack.
long long relayTotal(int i) {
    // Base case: runner 0 does not exist; the race has ended, so nothing is left to add.
    if (i == 0) return 0;  // viz: base
    long long here = v[i];
    // Leap of faith: relayTotal(nx[i]) is the total from the next runner to the end.
    long long rest = relayTotal(nx[i]);
    long long total = here + rest;  // viz: combine
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    v.assign(n + 1, 0);
    nx.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> v[i];
    for (int i = 1; i <= n; i++) cin >> nx[i];
    cout << relayTotal(1) << '\n';
    return 0;
}
