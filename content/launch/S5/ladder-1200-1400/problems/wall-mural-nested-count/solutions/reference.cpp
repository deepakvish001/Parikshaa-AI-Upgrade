#include <bits/stdc++.h>
using namespace std;

// Sort pos[lo, hi) by right end rs[...]. For every mural p in the left half, add to cnt[p]
// how many murals of the right half (later in the l-order) have a right end <= rs[p].
void mergeCount(const vector<long long>& rs, vector<int>& pos, vector<int>& tmp, vector<int>& cnt, int lo, int hi) {
    if (hi - lo <= 1) return;
    int mid = (lo + hi) / 2;
    mergeCount(rs, pos, tmp, cnt, lo, mid);
    mergeCount(rs, pos, tmp, cnt, mid, hi);
    int i = lo, j = mid, k = lo;
    while (i < mid) {
        if (j < hi && rs[pos[j]] <= rs[pos[i]]) {
            tmp[k] = pos[j];
            j++;
        } else {
            int p = pos[i];
            int smaller = j - mid;
            cnt[p] += smaller;  // viz: take-left
            tmp[k] = p;
            i++;
        }
        k++;
    }
    while (j < hi) tmp[k++] = pos[j++];
    for (int q = lo; q < hi; q++) pos[q] = tmp[q];
}

vector<int> countInside(const vector<long long>& l, const vector<long long>& r) {
    int n = l.size();
    // Sort by left end; on the same left end, the longer mural (bigger r) first.
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (l[a] != l[b]) return l[a] < l[b];
        return r[a] > r[b];
    });
    vector<long long> rs(n);
    for (int p = 0; p < n; p++) rs[p] = r[order[p]];
    vector<int> pos(n), tmp(n), cnt(n, 0);
    iota(pos.begin(), pos.end(), 0);
    mergeCount(rs, pos, tmp, cnt, 0, n);
    vector<int> ans(n);
    for (int p = 0; p < n; p++) ans[order[p]] = cnt[p];
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    vector<int> ans = countInside(l, r);
    string out;
    for (int x : ans) {
        out += to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
