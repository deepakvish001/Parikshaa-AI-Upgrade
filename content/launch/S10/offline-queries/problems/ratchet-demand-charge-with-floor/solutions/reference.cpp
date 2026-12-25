#include <bits/stdc++.h>
using namespace std;

// a[i] is the load of day i + 1; question j covers days ls[j]..rs[j] with floor fs[j].
vector<long long> demandBills(const vector<int>& a, const vector<int>& ls, const vector<int>& rs, const vector<int>& fs) {
    int n = a.size(), q = ls.size();
    vector<vector<int>> asked(n + 1);
    for (int j = 0; j < q; j++) asked[ls[j]].push_back(j);
    vector<int> day(n), load(n);
    vector<long long> run(n), answer(q, 0);
    int size = 0;
    for (int l = n; l >= 1; l--) {
        int x = a[l - 1];
        while (size > 0 && load[size - 1] <= x) size--;
        int end = size > 0 ? day[size - 1] : n + 1;
        run[size] = (size > 0 ? run[size - 1] : 0) + 1LL * x * (end - l);
        day[size] = l;
        load[size] = x;
        size++;  // viz: push
        for (int j : asked[l]) {
            int r = rs[j], f = fs[j];
            int lo = 0, hi = size - 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (day[mid] <= r) hi = mid; else lo = mid + 1;
            }
            int k = lo;
            lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (load[mid] > f) lo = mid + 1; else hi = mid;
            }
            int up = lo - 1;
            if (up < 0 || day[up] > r) {
                answer[j] = 1LL * f * (r - l + 1);  // viz: floor
            } else {
                answer[j] = 1LL * f * (day[up] - l) + run[up] - run[k] + 1LL * load[k] * (r - day[k] + 1);  // viz: ask
            }
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), ls(q), rs(q), fs(q);
    for (int& x : a) cin >> x;
    for (int i = 0; i < q; i++) cin >> ls[i] >> rs[i] >> fs[i];
    for (long long x : demandBills(a, ls, rs, fs)) cout << x << '\n';
    return 0;
}
