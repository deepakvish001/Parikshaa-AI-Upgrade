#include <bits/stdc++.h>
using namespace std;

// Wrong: counts a train as "waited" when it arrives at the very minute the
// platform becomes free (arrive <= freeAt). That train waits 0 minutes, so the
// number of trains that waited comes out too big (the total is still right).
int main() {
    int n, m;
    long long a, b;
    cin >> n >> m >> a >> b;
    vector<long long> up(n), br(m);
    for (auto& x : up) cin >> x;
    for (auto& x : br) cin >> x;
    size_t i = 0, j = 0;
    long long freeAt = 0, waited = 0, total = 0;
    while (i < up.size() || j < br.size()) {
        long long arrive, dur;
        if (j == br.size() || (i < up.size() && up[i] <= br[j])) { arrive = up[i++]; dur = a; }
        else { arrive = br[j++]; dur = b; }
        if (arrive <= freeAt) waited++;
        long long start = max(arrive, freeAt);
        total += start - arrive;
        freeAt = start + dur;
    }
    cout << waited << ' ' << total << '\n';
    return 0;
}
