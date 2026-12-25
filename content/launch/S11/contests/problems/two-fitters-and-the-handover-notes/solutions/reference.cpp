#include <bits/stdc++.h>
using namespace std;

// a[i], b[i] are the minutes Meera and Kabir need for pump i. Return the earliest end time.
int earliestFinish(const vector<int>& a, const vector<int>& b, int s) {
    const int NONE = 1000000000;
    int n = a.size(), cap = 0;
    for (int v : a) cap += v + s;
    vector<int> meera(cap + 1, NONE), kabir(cap + 1, NONE), nm(cap + 1), nk(cap + 1);
    meera[a[0]] = 0;
    kabir[0] = b[0];
    for (int i = 1; i < n; i++) {
        int x = a[i], y = b[i];
        for (int t = 0; t <= cap; t++) {
            int stay = t >= x ? meera[t - x] : NONE;
            int come = t >= x + s ? kabir[t - x - s] : NONE;
            nm[t] = std::min(stay, come);  // viz: meera
            nk[t] = std::min(kabir[t] + y, meera[t] + y + s);  // viz: kabir
        }
        meera.swap(nm);
        kabir.swap(nk);
    }
    int best = NONE;
    for (int t = 0; t <= cap; t++) best = std::min(best, std::max(t, std::min(meera[t], kabir[t])));
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    cin >> n >> s;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << earliestFinish(a, b, s) << '\n';
    return 0;
}
