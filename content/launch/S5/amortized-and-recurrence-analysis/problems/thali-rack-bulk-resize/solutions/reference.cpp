#include <bits/stdc++.h>
using namespace std;

// The rack: cap slots, size thalis on it, copies = thalis moved so far. All three can pass 2^31.
long long cap = 1, sz = 0, copies = 0;

// k thalis arrive one by one. A thali that finds the rack full first doubles it (moving every thali).
// We jump over whole runs of free slots, so the loop runs once per doubling, not once per thali.
void addThalis(long long k) {
    while (k > 0) {
        if (sz == cap) {
            copies += sz;
            cap *= 2;  // viz: grow
        }
        long long take = min(cap - sz, k);
        sz += take;
        k -= take;
    }
}

// k thalis leave one by one. After a thali leaves, if cap > 1 and 4 * size <= cap, the rack is
// halved and the remaining thalis are moved. We jump straight to the next size that triggers it.
void removeThalis(long long k) {
    while (k > 0) {
        if (cap == 1) {
            sz -= k;
            k = 0;
            break;
        }
        long long low = cap / 4;    // the rack is halved when size reaches low
        long long need = sz - low;  // removals until that happens; at least 1
        if (k < need) {
            sz -= k;
            k = 0;
        } else {
            sz = low;
            k -= need;
            copies += sz;
            cap /= 2;  // viz: shrink
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        string op;
        long long k;
        cin >> op >> k;
        if (op == "+") addThalis(k);
        else removeThalis(k);
    }
    cout << copies << ' ' << cap << '\n';
    return 0;
}
