#include <bits/stdc++.h>
using namespace std;

static vector<int> rows[205];
static int ownerOf[405];
static char seenAt[405];

static bool place(int x, int holder) {
    for (int y : rows[x]) {
        if (seenAt[y]) continue;
        seenAt[y] = 1;
        if (ownerOf[y] < 0 || place(ownerOf[y], ownerOf[y])) {
            ownerOf[y] = holder;
            return true;
        }
    }
    return false;
}
// pairs[i] = {actor, costume} from 1. Return the largest safe t, or -1.
int safeLosses(int a, int b, const vector<pair<int, int>>& pairs) {
    for (auto& p : pairs) rows[p.first - 1].push_back(p.second - 1);
    memset(ownerOf, -1, sizeof(ownerOf));
    for (int x = 0; x < a; x++) {
        memset(seenAt, 0, sizeof(seenAt));
        if (!place(x, x)) return -1;
    }
    int best = b;
    for (int x = 0; x < a; x++) {
        vector<int> saved(ownerOf, ownerOf + b);
        int extra = 0;
        while (extra < best) {
            memset(seenAt, 0, sizeof(seenAt));
            if (!place(x, x)) break;
            extra++;  // viz: copy
        }
        best = extra;  // viz: best
        std::copy(saved.begin(), saved.end(), ownerOf);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, k;
    cin >> a >> b >> k;
    vector<pair<int, int>> pairs(k);
    for (auto& p : pairs) cin >> p.first >> p.second;
    cout << safeLosses(a, b, pairs) << '\n';
    return 0;
}
