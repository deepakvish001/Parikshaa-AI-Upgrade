#include <bits/stdc++.h>
using namespace std;

// got[j] = number of i < j with v[i] < v[j] and p[i] <= p[j]
vector<long long> below(const vector<int>& v, const vector<int>& p) {
    int n = v.size();
    const int top = 100001;
    vector<int> tree(top + 1, 0), order(n), merged(n);
    vector<long long> got(n, 0);
    for (int i = 0; i < n; i++) order[i] = i;
    for (int width = 1; width < n; width *= 2) {
        for (int lo = 0; lo + width < n; lo += 2 * width) {
            int mid = lo + width, hi = min(lo + 2 * width, n);
            int i = lo, out = lo;
            for (int q = mid; q < hi; q++) {
                int j = order[q];
                while (i < mid && v[order[i]] < v[j]) {
                    for (int k = p[order[i]]; k <= top; k += k & -k) tree[k]++;
                    merged[out++] = order[i++];
                }
                long long s = 0;
                for (int k = p[j]; k > 0; k &= k - 1) s += tree[k];
                got[j] += s;  // viz: ask
                merged[out++] = j;
            }
            for (int t = lo; t < i; t++)
                for (int k = p[order[t]]; k <= top && tree[k]; k += k & -k) tree[k] = 0;
            while (i < mid) merged[out++] = order[i++];
            copy(merged.begin() + lo, merged.begin() + hi, order.begin() + lo);
        }
    }
    return got;
}

long long countChains(const vector<int>& v, const vector<int>& p) {
    int n = v.size();
    vector<long long> left(n, 0), slowRight(n, 0);
    for (int j = 0; j < n; j++) {
        for (int i = 0; i < n; i++) {
            if (i < j && v[i] < v[j] && p[i] <= p[j]) left[j]++;
            else if (i > j && v[i] > v[j] && p[i] >= p[j]) slowRight[j]++;
        }
    }
    vector<int> fv(n), fp(n);
    for (int i = 0; i < n; i++) {
        fv[i] = 100001 - v[n - 1 - i];
        fp[i] = 100001 - p[n - 1 - i];
    }
    vector<long long> right = below(fv, fp);
    long long total = 0;
    for (int j = 0; j < n; j++) total += left[j] * slowRight[j];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> v(n), p(n);
    for (int i = 0; i < n; i++) cin >> v[i] >> p[i];
    cout << countChains(v, p) << '\n';
    return 0;
}
