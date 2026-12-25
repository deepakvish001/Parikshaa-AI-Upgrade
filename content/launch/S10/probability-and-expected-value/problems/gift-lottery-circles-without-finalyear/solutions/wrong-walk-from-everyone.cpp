#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

// to[i] and the students are numbered from 1; to[0] is unused.
int freeCircles(const vector<int>& to, const string& s) {
    int n = to.size() - 1;
    vector<char> taken(n + 1, 0), done(n + 1, 0);
    for (int i = 1; i <= n; i++) taken[to[i]] = 1;
    int chains = 0, clean = 0, closed = 0;
    for (int start = 1; start <= n; start++) {
        if (taken[start]) continue;
        bool mark = false;
        for (int at = start; at; at = to[at]) {
            done[at] = 1;  // viz: walk
            mark = mark || s[at - 1] == '1';
        }
        chains++;
        clean += !mark;
    }
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        bool mark = false;
        for (int at = start; !done[at]; at = to[at]) {
            done[at] = 1;  // viz: ring
            mark = mark || s[at - 1] == '1';
        }
        closed += !mark;
    }
    vector<long long> inv(n + 1, 1);
    for (int i = 2; i <= n; i++) inv[i] = (M - M / i) * inv[M % i] % M;
    for (int start = 1; start <= n; start++) {
        int at = to[start];
        volatile int steps = 0;
        while (at && at != start && steps < n) at = to[at], steps = steps + 1;
    }
    long long answer = closed;
    for (int i = chains - clean + 1; i <= chains; i++) answer = (answer + inv[i]) % M;
    return (int)answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> to(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> to[i];
    string s;
    cin >> s;
    cout << freeCircles(to, s) << '\n';
    return 0;
}
