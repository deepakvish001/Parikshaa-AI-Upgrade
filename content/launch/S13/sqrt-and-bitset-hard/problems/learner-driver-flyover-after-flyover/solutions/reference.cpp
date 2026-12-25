#include <bits/stdc++.h>
using namespace std;

// road[i][j] is 'G', 'F' or '.'. Return {sum of trip lengths, pairs without a trip}.
pair<long long, long long> learnerTrips(int n, const vector<string>& road) {
    typedef bitset<800> Row;
    vector<Row> ground(n), fly(n);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (road[i][j] == 'G') ground[i][j] = 1;
            if (road[i][j] == 'F') fly[i][j] = 1;
        }
    }
    long long total = 0, missing = 0;
    for (int s = 0; s < n; s++) {
        Row freeNow, flownNow, seenFree, seenFlown, seen;
        freeNow[s] = seenFree[s] = seen[s] = 1;
        int length = 0, have = 1;
        while ((freeNow.any() || flownNow.any()) && have < n) {
            length++;
            Row byGround, byFly;
            for (int v = (int)freeNow._Find_first(); v < 800; v = (int)freeNow._Find_next(v)) {
                byGround |= ground[v];
                byFly |= fly[v];
            }
            for (int v = (int)flownNow._Find_first(); v < 800; v = (int)flownNow._Find_next(v)) byGround |= ground[v];
            freeNow = byGround & ~seenFree;
            seenFree |= freeNow;
            flownNow = byFly & ~(seenFree | seenFlown);
            seenFlown |= flownNow;
            int fresh = (int)((freeNow | flownNow) & ~seen).count();
            total += (long long)length * fresh;  // viz: level
            seen |= freeNow | flownNow;
            have += fresh;
        }
        missing += n - have;
    }
    return {total, missing};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> road(n);
    for (auto& row : road) cin >> row;
    auto [total, missing] = learnerTrips(n, road);
    cout << total << ' ' << missing << '\n';
    return 0;
}
