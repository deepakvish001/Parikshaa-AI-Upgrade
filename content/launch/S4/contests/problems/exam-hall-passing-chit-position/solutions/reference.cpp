#include <bits/stdc++.h>
using namespace std;

// dirs[i] is the choice of seat i + 1. Return the seat, or 0.
int whereIsChit(int n, int s, long long t, const string& dirs) {
    int at = s - 1;
    while (t > 0) {
        int to = at + (dirs[at] == 'R' ? 1 : -1);
        if (to < 0 || to >= n) return 0;
        if (dirs[to] != dirs[at]) return (t % 2 ? to : at) + 1;
        at = to;
        t--;  // viz: pass
    }
    return at + 1;
}

int main() {
    int n, s;
    long long t;
    string dirs;
    cin >> n >> s >> t >> dirs;
    cout << whereIsChit(n, s, t, dirs) << '\n';
    return 0;
}
