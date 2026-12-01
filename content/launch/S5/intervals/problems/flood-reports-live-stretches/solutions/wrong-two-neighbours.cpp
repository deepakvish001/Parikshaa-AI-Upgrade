#include <bits/stdc++.h>
using namespace std;

// Wrong: joins the new report only with its nearest stretch on the left and its nearest
// stretch on the right. A long report that covers three or more old stretches leaves the
// middle ones in the map, so the count is too big and the length is counted twice.
int main() {
    int n;
    scanf("%d", &n);
    map<int, int> blocks;
    long long total = 0;
    for (int k = 0; k < n; k++) {
        int l, r;
        scanf("%d %d", &l, &r);
        int nl = l, nr = r;
        auto it = blocks.upper_bound(l);
        if (it != blocks.begin()) {
            auto p = prev(it);
            if (p->second >= l) {
                nl = min(nl, p->first);
                nr = max(nr, p->second);
                total -= p->second - p->first;
                blocks.erase(p);
            }
        }
        it = blocks.lower_bound(l);
        if (it != blocks.end() && it->first <= r) {
            nr = max(nr, it->second);
            total -= it->second - it->first;
            blocks.erase(it);
        }
        blocks[nl] = nr;
        total += nr - nl;
        printf("%d %lld\n", (int)blocks.size(), total);
    }
    return 0;
}
