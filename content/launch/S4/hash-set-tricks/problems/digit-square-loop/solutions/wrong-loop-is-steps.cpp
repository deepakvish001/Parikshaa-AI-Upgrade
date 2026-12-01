#include <bits/stdc++.h>
using namespace std;

// Bug: it finds the first repeat correctly but prints the number of steps as the loop length too,
// as if the start were always on the loop. Starts with a tail before the loop get a wrong length.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w, q;
    cin >> w >> q;
    long long half = 1;
    for (int d = 0; d < w / 2; d++) half *= 10;
    long long size = half * half;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        unordered_set<long long> seen;
        int step = 0;
        while (!seen.count(x)) {
            seen.insert(x);
            x = x * x / half % size;
            step++;
        }
        out += to_string(step) + " " + to_string(step) + "\n";
    }
    cout << out;
    return 0;
}
