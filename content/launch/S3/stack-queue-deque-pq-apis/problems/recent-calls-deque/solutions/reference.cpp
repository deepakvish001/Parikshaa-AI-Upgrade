#include <bits/stdc++.h>
using namespace std;

// queue<int>: push() at the back, front() is the oldest call, pop() removes it (and returns
// void). The window is [t - w + 1, t]; t - w + 1 >= 1 - 2 * 10^9 + 1 still fits in int.
// The new call is pushed first, so front() is never called on an empty queue.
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
        q.push(t);                                                             // viz: arrive
        int low = t - w + 1;
        while (q.front() < low) {
            q.pop();                                                           // viz: expire
        }
        out += to_string(q.size()) + '\n';                                     // viz: count
    }
    cout << out;
    return 0;
}
