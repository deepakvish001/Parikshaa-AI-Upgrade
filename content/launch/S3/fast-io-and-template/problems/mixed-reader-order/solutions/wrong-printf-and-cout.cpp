#include <bits/stdc++.h>
using namespace std;

// Bug: input is fine, but after sync_with_stdio(false) the output mixes printf and cout. They now
// have 2 separate buffers. The printf text waits in stdout's buffer, cout's buffer is written
// first, and the 2 lines come out in the wrong order: the numbers first, then the name.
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
    cin.ignore(numeric_limits<streamsize>::max(), '\n');
    string name;
    getline(cin, name);
    printf("%s\n", name.c_str());
    cout << total << ' ' << best << '\n';
    return 0;
}
