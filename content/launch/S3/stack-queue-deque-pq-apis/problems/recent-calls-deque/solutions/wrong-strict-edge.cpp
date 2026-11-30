#include <bits/stdc++.h>
using namespace std;

// Bug: pops while front() <= t - w + 1, so a call exactly at the left edge t - w + 1 is
// thrown out. The window must include that second: with W = 10, the calls at 2 and 11 are
// both in the window of 11, but this prints 2 instead of 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    queue<int> q;
    string out;
    for (int i = 0; i < n; i++) {
        int t;
        cin >> t;
        int low = t - w + 1;
        while (!q.empty() && q.front() <= low) q.pop();
        q.push(t);
        out += to_string(q.size()) + '\n';
    }
    cout << out;
    return 0;
}
