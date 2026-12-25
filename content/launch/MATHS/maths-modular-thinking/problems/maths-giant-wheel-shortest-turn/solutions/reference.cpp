#include <bits/stdc++.h>
using namespace std;

// Return the signed steps for each request.
vector<long long> wheelTurns(long long n, const vector<long long>& requests) {
    long long at = 0;
    vector<long long> turns;
    for (long long v : requests) {
        long long seat = (v % n + n) % n;
        long long d = (seat - at + n) % n;
        if (d > n - d) d -= n;
        at = seat;
        turns.push_back(d);  // viz: turn
    }
    return turns;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int m;
    cin >> n >> m;
    vector<long long> requests(m);
    for (auto& v : requests) cin >> v;
    for (long long x : wheelTurns(n, requests)) cout << x << ' ';
    cout << '\n';
    return 0;
}
