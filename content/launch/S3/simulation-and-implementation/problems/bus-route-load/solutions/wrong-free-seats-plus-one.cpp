#include <bits/stdc++.h>
using namespace std;

// Bug: counts the free seats as cap - load + 1, as if seats load..cap were all free
// (counting both ends). 1 extra person boards whenever the bus fills up: at stop 2 of
// sample 1 it lets 6 board into 5 free seats.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long cap;
    cin >> n >> cap;
    long long load = 0, peak = 0;
    string out;
    for (int i = 0; i < n; i++) {
        long long d, u;
        cin >> d >> u;
        load -= d;
        long long board = min(u, cap - load + 1);
        load += board;
        peak = max(peak, load);
        out += to_string(u - board) + (i + 1 < n ? " " : "\n");
    }
    out += to_string(peak) + "\n";
    cout << out;
    return 0;
}
