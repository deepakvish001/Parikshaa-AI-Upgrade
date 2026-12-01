#include <bits/stdc++.h>
using namespace std;

// Bug: "cin >> p" stops right after the last number of line 2 and leaves its '\n' unread. The
// getline that follows reads up to that '\n' and returns an empty string, so the 1st line of
// the output is empty instead of the house name.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0, best = 0;
    for (int i = 0; i < n; i++) {
        long long p;
        cin >> p;
        total += p;
        best = max(best, p);
    }
    string name;
    getline(cin, name);
    cout << name << '\n' << total << ' ' << best << '\n';
    return 0;
}
