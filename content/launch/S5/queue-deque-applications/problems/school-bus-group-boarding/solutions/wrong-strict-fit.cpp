#include <bits/stdc++.h>
using namespace std;

queue<long long> groups;  // group sizes in line order, the first group at the front

long long boardBus(long long c) {
    // Groups board from the front while the whole front group fits; the first group that does not fit stops it.
    long long seats = c;
    long long boarded = 0;
    // Mistake: < means a group that fills the last seats exactly is left behind.
    while (!groups.empty() && groups.front() < seats) {
        long long g = groups.front();
        groups.pop();
        seats -= g;
        boarded += g;
    }
    return boarded;
}

int groupsLeft() { return (int)groups.size(); }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    for (int i = 0; i < n; i++) {
        long long g;
        cin >> g;
        groups.push(g);
    }
    string out;
    for (int j = 0; j < m; j++) {
        long long c;
        cin >> c;
        out += to_string(boardBus(c));
        out += '\n';
    }
    out += to_string(groupsLeft());
    out += '\n';
    cout << out;
    return 0;
}
