#include <bits/stdc++.h>
using namespace std;

int seatGuests(int n, const vector<int>& family, const vector<int>& want) {
    const int INF = 1000000000;
    vector<int> before(n + 1, INF), cur(n + 1, INF);
    for (size_t j = 0; j < family.size(); j++) {
        fill(cur.begin(), cur.end(), INF);
        bool same = j > 0 && family[j] == family[j - 1];
        int low = j == 0 ? 0 : INF;
        for (int c = 1; c <= n; c++) {
            if (j > 0 && c >= 2) low = min(low, before[c - 2]);
            int base = same ? before[c - 1] : low;
            if (base < INF) cur[c] = base + abs(c - want[j]);  // viz: sit
        }
        before = cur;
    }
    int best = *min_element(before.begin(), before.end());
    return best < INF ? best : -1;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> family(m), want(m);
    for (int& v : family) cin >> v;
    for (int& v : want) cin >> v;
    cout << seatGuests(n, family, want) << '\n';
    return 0;
}
