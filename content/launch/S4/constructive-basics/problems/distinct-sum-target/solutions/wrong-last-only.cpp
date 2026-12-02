#include <bits/stdc++.h>
using namespace std;

// Mistake: puts all of the extra on the last ticket only. When that ticket would pass 10^9 it
// gives up and prints -1, although spreading the extra over several tickets works.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long CAP = 1000000000LL;
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n, s;
        cin >> n >> s;
        long long low = n * (n + 1) / 2;
        long long last = n + (s - low);
        if (s < low || last > CAP) {
            out += "-1\n";
            continue;
        }
        for (long long i = 1; i < n; i++) out += to_string(i) + " ";
        out += to_string(last) + "\n";
    }
    cout << out;
    return 0;
}
