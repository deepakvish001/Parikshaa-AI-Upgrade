#include <bits/stdc++.h>
using namespace std;

// Counts in a hash map, first arrivals in a queue. After each order, drop every
// front id that has come more than once; the front is then the answer.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<string, int> cnt;
    cnt.reserve(2 * n + 1);
    deque<string> q;
    string out, x;
    for (int t = 1; t <= n; t++) {
        cin >> x;  // read as a string: "0450" and "450" are different ids
        if (++cnt[x] == 1) q.push_back(x);
        while (!q.empty() && cnt[q.front()] > 1) q.pop_front();
        const string& ans = q.empty() ? string("NONE") : q.front();
        out += ans;
        out += '\n';                                                           // viz: order
    }
    cout << out;
    return 0;
}
