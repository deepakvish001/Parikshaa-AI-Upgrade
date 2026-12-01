#include <bits/stdc++.h>
using namespace std;

// 1 pass. best and second are the 2 highest DIFFERENT scores so far; c1 and c2 count them.
// NEG is below every score (scores are at least -10^9), so it means "no score yet".
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long NEG = LLONG_MIN;
    int n;
    cin >> n;
    long long best = NEG, second = NEG;
    int c1 = 0, c2 = 0;
    for (int k = 0; k < n; k++) {
        long long x;
        cin >> x;
        if (x > best) {
            second = best;
            c2 = c1;
            best = x;
            c1 = 1;                                                            // viz: new-best
        } else if (x == best) {
            c1++;                                                              // viz: tie-best
        } else if (x > second) {
            second = x;
            c2 = 1;                                                            // viz: new-second
        } else if (x == second) {
            c2++;                                                              // viz: tie-second
        }
    }
    string out = second == NEG ? "NONE" : to_string(second) + " " + to_string(c2); // viz: answer
    cout << out << '\n';
    return 0;
}
