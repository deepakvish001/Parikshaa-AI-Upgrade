#include <bits/stdc++.h>
using namespace std;

// Wrong: the merge loop runs only while BOTH lines still have trains.
// When one line runs out, the trains left on the other line are never served,
// so their waits are lost.
int main() {
    int n, m;
    long long a, b;
    cin >> n >> m >> a >> b;
    vector<long long> up(n), br(m);
    for (auto& x : up) cin >> x;
    for (auto& x : br) cin >> x;
    size_t i = 0, j = 0;
    long long freeAt = 0, waited = 0, total = 0;
    while (i < up.size() && j < br.size()) {
        long long arrive, dur;
        if (up[i] <= br[j]) { arrive = up[i++]; dur = a; }
        else { arrive = br[j++]; dur = b; }
        long long start = max(arrive, freeAt);
        if (start > arrive) { waited++; total += start - arrive; }
        freeAt = start + dur;
    }
    cout << waited << ' ' << total << '\n';
    return 0;
}
