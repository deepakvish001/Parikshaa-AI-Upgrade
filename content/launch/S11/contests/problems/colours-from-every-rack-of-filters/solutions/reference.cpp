#include <bits/stdc++.h>
using namespace std;

long long totalColours(const vector<int>& a) {
    const long long MOD = 1000000007LL;
    int vec[30] = {0};
    int where[30] = {0};
    int order[31];
    int size = 0;
    long long total = 0;
    for (int r = 1; r <= (int)a.size(); r++) {
        int x = a[r - 1], at = r;
        while (x) {
            int bit = 31 - __builtin_clz(x);
            if (!vec[bit]) {
                vec[bit] = x, where[bit] = at;
                break;
            }
            if (where[bit] < at) {
                swap(vec[bit], x);
                swap(where[bit], at);
            }
            x ^= vec[bit];
        }
        size = 0;
        for (int b = 0; b < 30; b++)
            if (where[b]) order[size++] = where[b];
        sort(order, order + size, greater<int>());
        long long part = 0, previous = r, ways = 1;
        for (int k = 0; k < size; k++) {
            part += (previous - order[k]) * ways;
            previous = order[k];
            ways *= 2;
        }
        part += previous * ways;
        total = (total + part % MOD) % MOD;  // viz: end
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << totalColours(a) << '\n';
    return 0;
}
