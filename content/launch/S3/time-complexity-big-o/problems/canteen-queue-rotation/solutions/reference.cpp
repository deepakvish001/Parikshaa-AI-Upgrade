#include <bits/stdc++.h>
using namespace std;

// k can be 10^18, so it is read as long long. After n moves the queue is back to the start,
// so only r = k mod n moves matter, and position j of the answer is a[(r + j) mod n].
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long r = k % n;                   // viz: shift
    string out;
    out.reserve(11LL * n + 1);
    for (int j = 0; j < n; j++) {
        if (j > 0) out += ' ';
        out += to_string(a[(r + j) % n]);  // viz: place
    }
    out += '\n';
    cout << out;
    return 0;
}
