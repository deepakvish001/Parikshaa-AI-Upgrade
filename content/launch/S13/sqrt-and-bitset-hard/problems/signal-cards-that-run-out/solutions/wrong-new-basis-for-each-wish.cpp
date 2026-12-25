#include <bits/stdc++.h>
using namespace std;

typedef bitset<3001> Row;

int main() {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    multimap<int, Row> cards;
    vector<Row> row(n + 1);
    vector<int> until(n + 1);
    for (int now = 1; now <= q; now++) {
        int what, x, s;
        scanf("%d %d", &what, &x);
        Row left;
        for (int j = what == 1 ? 3 : x; j > 0; j--) {
            scanf("%d", &s);
            left[s] = 1;
        }
        if (what == 1) {
            cards.insert({-x, left});
            continue;
        }
        while (!cards.empty() && -cards.rbegin()->first < now) cards.erase(prev(cards.end()));
        fill(until.begin(), until.end(), 0);
        for (auto& [life, card] : cards) {
            Row more = card;
            for (int p = more._Find_first(); p <= n; p = more._Find_next(p)) {
                if (!until[p]) {
                    row[p] = more;
                    until[p] = -life;
                    break;
                }
                more ^= row[p];
            }
        }
        int last = 1000000000;
        for (int p = left._Find_first(); p <= n; p = left._Find_next(p)) {
            if (!until[p]) {
                last = 0;
                break;
            }
            last = min(last, until[p]);
            left ^= row[p];
        }
        printf("%d\n", last);
    }
}
