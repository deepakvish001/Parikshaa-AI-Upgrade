#include <bits/stdc++.h>
using namespace std;

struct Node {
    int l, r, num;
};
static Node T[1400005];
static int used = 1;

static int add(int old, int lo, int hi, int pos, int step) {
    int node = used++;
    T[node] = T[old];
    T[node].num += step;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) T[node].l = add(T[old].l, lo, mid, pos, step);
        else T[node].r = add(T[old].r, mid + 1, hi, pos, step);
    }
    return node;
}
// a[0..n-1] are the reader numbers; question i is l[i], k[i]. Return the slip numbers.
vector<int> regularSlip(int n, const vector<int>& a, int q, const vector<int>& l, const vector<int>& k) {
    used = 1;
    vector<int> after(n + 2, 0), seen(n + 1, 0), root(n + 2, 0), answers;
    for (int i = n; i >= 1; i--) {
        int reader = a[i - 1];
        int second = after[i] = seen[reader];
        seen[reader] = i;
        int version = root[i + 1];
        if (second) {
            version = add(version, 1, n, second, 1);
            if (after[second]) version = add(version, 1, n, after[second], -1);
        }
        root[i] = version;
    }
    vector<int> before(n + 1, 0), times(n + 1, 0);
    for (int j = 1; j <= n; j++) before[j] = before[j - 1] + (++times[a[j - 1]] == 2);
    for (int i = 0; i < q; i++) {
        int node = root[1], need = k[i] + before[l[i] - 1];
        if (T[node].num < need) {
            answers.push_back(-1);
            continue;
        }
        int lo = 1, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2, here = T[T[node].l].num;
            if (need <= here) {
                node = T[node].l, hi = mid;
            } else {
                need -= here;
                node = T[node].r, lo = mid + 1;
            }
        }
        answers.push_back(lo);  // viz: found
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), l(q), k(q);
    for (int& e : a) cin >> e;
    for (int i = 0; i < q; i++) cin >> l[i] >> k[i];
    for (int x : regularSlip(n, a, q, l, k)) cout << x << '\n';
    return 0;
}
