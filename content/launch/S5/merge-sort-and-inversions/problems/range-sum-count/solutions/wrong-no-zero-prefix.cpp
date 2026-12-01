#include <bits/stdc++.h>
using namespace std;

vector<long long> tmp;  // one shared buffer for every merge

// Sort p[lo..hi] and return the pairs i < j inside it with L <= p[j] - p[i] <= R.
long long sortCount(vector<long long>& p, int lo, int hi, long long L, long long R) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long total = sortCount(p, lo, mid, L, R) + sortCount(p, mid + 1, hi, L, R);
    // Cross pairs: i in the left half, j in the right half. Both halves are sorted now.
    // For p[j], the good p[i] are the left items in [p[j] - R, p[j] - L]: a window that only moves right.
    int first = lo;  // first left index with p[i] >= p[j] - R
    int past = lo;   // first left index with p[i] > p[j] - L
    for (int j = mid + 1; j <= hi; j++) {
        while (first <= mid && p[first] < p[j] - R) first++;
        while (past <= mid && p[past] <= p[j] - L) past++;
        total += past - first;
    }
    // The usual merge of the two sorted halves, through the shared buffer.
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (p[i] <= p[j]) tmp[k++] = p[i++];
        else tmp[k++] = p[j++];
    }
    while (i <= mid) tmp[k++] = p[i++];
    while (j <= hi) tmp[k++] = p[j++];
    for (k = lo; k <= hi; k++) p[k] = tmp[k];
    return total;
}

long long countRangeSums(const vector<long long>& a, long long L, long long R) {
    // p[0] = 0 and p[r] = a[0] + ... + a[r - 1]. The days l..r have the total p[r] - p[l - 1].
    int n = a.size();
    vector<long long> p(n + 1, 0);
    for (int r = 0; r < n; r++) p[r + 1] = p[r] + a[r];
    tmp.assign(n + 1, 0);
    // Mistake: starts at p[1], so p[0] = 0 is left out and no stretch can start on day 1.
    return sortCount(p, 1, n, L, R);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L, R;
    cin >> n >> L >> R;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << countRangeSums(a, L, R) << "\n";
    return 0;
}
