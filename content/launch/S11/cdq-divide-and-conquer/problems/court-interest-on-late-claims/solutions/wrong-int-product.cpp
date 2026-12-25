#include <bits/stdc++.h>
using namespace std;

struct Entry { int kind, a, b, c; };

vector<long long> interestDue(const vector<Entry>& e) {
    int n = e.size();
    const int top = 100000;
    vector<long long> sumW(top + 1, 0), sumWD(top + 1, 0), got(n, 0);
    vector<int> order(n), merged(n), used;
    for (int i = 0; i < n; i++) order[i] = i;
    for (int width = 1; width < n; width *= 2) {
        for (int lo = 0; lo + width < n; lo += 2 * width) {
            int mid = lo + width, hi = min(lo + 2 * width, n);
            int i = lo, out = lo;
            used.clear();
            for (int q = mid; q < hi; q++) {
                int j = order[q];
                while (i < mid && e[order[i]].a <= e[j].a) {
                    const Entry& x = e[order[i]];
                    merged[out++] = order[i++];
                    if (x.kind != 1) continue;
                    used.push_back(x.b);
                    for (int k = x.b; k <= top; k += k & -k) {
                        sumW[k] += x.c;
                        sumWD[k] += (int)((unsigned)x.c * (unsigned)x.a);
                    }
                }
                merged[out++] = j;
                if (e[j].kind != 2) continue;
                long long a = 0, b = 0;
                for (int k = e[j].c; k > 0; k &= k - 1) { a += sumW[k]; b += sumWD[k]; }
                for (int k = e[j].b - 1; k > 0; k &= k - 1) { a -= sumW[k]; b -= sumWD[k]; }
                got[j] += e[j].a * a - b;  // viz: ask
            }
            for (int c : used)
                for (int k = c; k <= top && sumW[k]; k += k & -k) { sumW[k] = 0; sumWD[k] = 0; }
            while (i < mid) merged[out++] = order[i++];
            copy(merged.begin() + lo, merged.begin() + hi, order.begin() + lo);
        }
    }
    vector<long long> res;
    for (int i = 0; i < n; i++)
        if (e[i].kind == 2) res.push_back(got[i]);
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<Entry> e(q);
    for (auto& x : e) cin >> x.kind >> x.a >> x.b >> x.c;
    for (long long v : interestDue(e)) cout << v << '\n';
    return 0;
}
