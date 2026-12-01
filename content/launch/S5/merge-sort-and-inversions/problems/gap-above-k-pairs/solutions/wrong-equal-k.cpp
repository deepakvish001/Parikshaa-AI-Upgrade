#include <bits/stdc++.h>
using namespace std;

vector<long long> tmp;  // one shared buffer for every merge

// Sort a[lo..hi] and return the pairs i < j inside it with a[i] - a[j] > k.
long long sortCount(vector<long long>& a, int lo, int hi, long long k) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long total = sortCount(a, lo, mid, k) + sortCount(a, mid + 1, hi, k);
    // Cross pairs: i in the left half, j in the right half. Both halves are sorted now.
    // a[i] - a[j] > k means a[i] > a[j] + k: for a[j], the good left items are a[p..mid].
    // a[j] + k can reach 3 * 10^9 in size, so it is computed in long long.
    int p = lo;  // first left index with a[p] > a[j] + k
    for (int j = mid + 1; j <= hi; j++) {
        // Mistake: < instead of <=, so a left item with a[i] - a[j] == k is counted too (that is >= k, not > k).
        while (p <= mid && a[p] < a[j] + k) p++;
        total += mid - p + 1;
    }
    // The usual merge of the two sorted halves, through the shared buffer.
    int i = lo, j = mid + 1, w = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) tmp[w++] = a[i++];
        else tmp[w++] = a[j++];
    }
    while (i <= mid) tmp[w++] = a[i++];
    while (j <= hi) tmp[w++] = a[j++];
    for (w = lo; w <= hi; w++) a[w] = tmp[w];
    return total;
}

long long countDropPairs(vector<long long> a, long long k) {  // takes a copy: the caller's array stays as it is
    tmp.assign(a.size(), 0);
    return sortCount(a, 0, (int)a.size() - 1, k);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << countDropPairs(a, k) << "\n";
    return 0;
}
