#include <bits/stdc++.h>
using namespace std;

const long long LOW = -(1LL << 60);
int sz;
vector<long long> tp, ad;

void pull(int v) {
    for (v >>= 1; v; v >>= 1) tp[v] = max(tp[2 * v], tp[2 * v + 1]) + ad[v];
}

void update(int left, int right, long long delta) {
    if (left >= right) return;
    left += sz;
    right += sz;
    int first = left, final_ = right - 1;
    for (; left < right; left >>= 1, right >>= 1) {
        if (left & 1) {
            tp[left] += delta;
            ad[left] += delta;
            left++;
        }
        if (right & 1) {
            --right;
            tp[right] += delta;
            ad[right] += delta;
        }
    }
    pull(first);
    pull(final_);
}

long long query(int left, int right) {
    left += sz;
    right += sz;
    int x = left, y = right - 1;
    long long head = LOW, tail = LOW;
    while (x) {
        if (left < right) {
            if (left & 1) head = max(head, tp[left++]);
            if (right & 1) tail = max(tail, tp[--right]);
            left >>= 1;
            right >>= 1;
        }
        x >>= 1;
        y >>= 1;
        head += ad[x];
        tail += ad[y];
    }
    return max(head, tail);
}

// Return the largest score.
long long bestScore(int n, int k, long long p, const vector<int>& a) {
    sz = 1;
    while (sz <= n) sz *= 2;
    tp.assign(2 * sz, LOW);
    ad.assign(2 * sz, 0);
    tp[sz] = 0;
    pull(sz);
    unordered_map<int, int> last, before;
    long long score = 0;
    for (int i = 1; i <= n; i++) {
        int v = a[i - 1];
        int r = last[v];
        int q = before[v];
        update(r, i, 1);
        update(q, r, -1);
        before[v] = r;
        last[v] = i;
        score = (int)(query(max(0, i - k), i) - p);  // viz: best
        tp[sz + i] = score;
        pull(sz + i);
    }
    return score;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long p;
    cin >> n >> k >> p;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << bestScore(n, k, p, a) << '\n';
    return 0;
}
