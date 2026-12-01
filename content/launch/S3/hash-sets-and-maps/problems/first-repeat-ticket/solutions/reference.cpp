#include <bits/stdc++.h>
using namespace std;

// Tickets go up to 10^18, so they are long long (an int stops at about 2.1 * 10^9).
// seen.count(t) only reads; it never adds t. The first t that is already in seen is the answer.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_set<long long> seen;
    seen.reserve(2 * n);
    string answer = "NONE";
    for (int i = 1; i <= n; i++) {
        long long t; cin >> t;                                                 // viz: read
        if (seen.count(t)) {
            answer = to_string(t);                                             // viz: found
            break;
        }
        seen.insert(t);                                                        // viz: add
    }
    cout << answer << '\n';
    return 0;
}
