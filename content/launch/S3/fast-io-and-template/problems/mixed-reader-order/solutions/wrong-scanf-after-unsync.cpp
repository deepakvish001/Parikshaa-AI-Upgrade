#include <bits/stdc++.h>
using namespace std;

// Bug: after sync_with_stdio(false), cin has its own buffer. "cin >> n" fills that buffer with the
// whole input (it arrives through a pipe, all at once), so the scanf calls that follow find
// nothing left in stdin's buffer: they fail, every point stays 0, and the name is read by cin
// from line 2. With a big input scanf starts somewhere in the middle instead. Wrong either way.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0, best = 0;
    for (int i = 0; i < n; i++) {
        long long p = 0;
        if (scanf("%lld", &p) != 1) p = 0;
        total += p;
        best = max(best, p);
    }
    cin.ignore(numeric_limits<streamsize>::max(), '\n');
    string name;
    getline(cin, name);
    cout << name << '\n' << total << ' ' << best << '\n';
    return 0;
}
