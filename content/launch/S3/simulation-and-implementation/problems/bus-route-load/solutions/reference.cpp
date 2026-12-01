#include <bits/stdc++.h>
using namespace std;

// At every stop: first get off, then board as many as fit. Values reach 2 * 10^9, so a
// sum like load + want passes int: keep everything in long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long cap;
    cin >> n >> cap;
    long long load = 0, peak = 0;
    auto freeSeats = [&]() { return cap - load; };
    string out;
    for (int i = 0; i < n; i++) {
        long long d, u;
        cin >> d >> u;
        load -= d;                                                             // viz: off
        long long board = min(u, freeSeats());
        long long left = u - board;
        load += board;
        peak = max(peak, load);
        out += to_string(left);                                                // viz: board
        out += (i + 1 < n) ? ' ' : '\n';
    }
    out += to_string(peak) + "\n";
    cout << out;
    return 0;
}
