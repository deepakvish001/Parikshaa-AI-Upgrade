#include <bits/stdc++.h>
using namespace std;

// The answer is at most n + 1, so only rolls 1..n+1 need a marker.
int smallestMissing(int n, const vector<int>& rolls) {
    vector<bool> seen(n + 2, false);
    for (int r : rolls) {
        if (r <= n + 1) {
            seen[r] = true;          // viz: mark
        }
    }
    int c = 1;                       // viz: start
    while (seen[c]) {
        c++;                         // viz: step
    }
    int ans = c;                     // viz: found
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> rolls(n);
    for (int i = 0; i < n; i++) cin >> rolls[i];
    cout << smallestMissing(n, rolls) << '\n';
    return 0;
}
