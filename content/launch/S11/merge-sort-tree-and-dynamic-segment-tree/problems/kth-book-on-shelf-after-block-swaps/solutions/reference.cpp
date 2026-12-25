#include <bits/stdc++.h>
using namespace std;

const int ROOM = 1 << 22;
int L[ROOM], R[ROOM], on[ROOM], used;
char mark[ROOM];

int make(int length) {
    used++;
    on[used] = length;
    L[used] = R[used] = 0;
    mark[used] = 0;
    return used;
}

void flipRange(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) {
        mark[v] ^= 1;
        on[v] = hi - lo + 1 - on[v];  // viz: whole
        return;
    }
    int mid = lo + (hi - lo) / 2;
    if (l <= mid) {
        if (!L[v]) L[v] = make(mid - lo + 1);
        flipRange(L[v], lo, mid, l, r);
    }
    if (r > mid) {
        if (!R[v]) R[v] = make(hi - mid);
        flipRange(R[v], mid + 1, hi, l, r);
    }
    int inside = (L[v] ? on[L[v]] : mid - lo + 1) + (R[v] ? on[R[v]] : hi - mid);
    on[v] = mark[v] ? hi - lo + 1 - inside : inside;
}

// events[j] is {1, l, r} or {2, k, 0}. Return the answers of the events of type 2.
vector<int> kthOnShelf(int n, const vector<array<int, 3>>& events) {
    used = 0;
    int root = make(n);
    vector<int> out;
    for (auto& e : events) {
        if (e[0] == 1) {
            flipRange(root, 1, n, e[1], e[2]);
            continue;
        }
        int k = e[1], v = root, lo = 1, hi = n, turned = 0;
        if (k > on[root]) {
            out.push_back(-1);
            continue;
        }
        while (v && lo < hi) {
            turned ^= mark[v];
            int mid = lo + (hi - lo) / 2;
            int left = L[v] ? on[L[v]] : mid - lo + 1;
            if (turned) left = mid - lo + 1 - left;
            if (k <= left) {
                v = L[v];
                hi = mid;
            } else {
                k -= left;
                v = R[v];
                lo = mid + 1;
            }
        }
        out.push_back(lo + k - 1);  // viz: found
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> events(q);
    for (auto& e : events) {
        cin >> e[0] >> e[1];
        e[2] = 0;
        if (e[0] == 1) cin >> e[2];
    }
    for (int x : kthOnShelf(n, events)) cout << x << '\n';
    return 0;
}
