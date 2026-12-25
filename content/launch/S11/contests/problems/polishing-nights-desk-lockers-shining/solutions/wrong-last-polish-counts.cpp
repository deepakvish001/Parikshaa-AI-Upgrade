#include <bits/stdc++.h>
using namespace std;

int findDull(vector<int>& jump, int x) {
    while (jump[x] != x) {
        jump[x] = jump[jump[x]];
        x = jump[x];
    }
    return x;
}

// nights holds {l, r}, asks holds {a, b, k}. Return the answer for each inspector.
vector<int> firstNights(int n, const vector<pair<int, int>>& nights, const vector<array<int, 3>>& asks) {
    int m = nights.size(), never = m + 1;
    vector<int> first(n, never), jump(n + 2);
    iota(jump.begin(), jump.end(), 0);
    for (int night = 1; night <= m; night++) {
        for (int x = nights[night - 1].first; x <= nights[night - 1].second; x++) first[x - 1] = night;
    }
    for (int night = m + 1; night <= m; night++) {
        int r = nights[night - 1].second;
        for (int x = findDull(jump, nights[night - 1].first); x <= r; x = findDull(jump, x)) {
            first[x - 1] = night;  // viz: paint
            jump[x] = x + 1;
        }
    }
    const int BITS = 15;
    vector<vector<int>> zeros(BITS, vector<int>(n + 1, 0));
    vector<int> count(BITS, 0), row = first;
    for (int bit = BITS - 1; bit >= 0; bit--) {
        vector<int> low, high;
        for (int i = 0; i < n; i++) {
            int one = row[i] >> bit & 1;
            (one ? high : low).push_back(row[i]);
            zeros[bit][i + 1] = zeros[bit][i] + (one ? 0 : 1);
        }
        count[bit] = low.size();
        low.insert(low.end(), high.begin(), high.end());
        row = low;
    }
    vector<int> answers;
    for (auto& ask : asks) {
        int lo = ask[0] - 1, hi = ask[1], k = ask[2], value = 0;
        for (int bit = BITS - 1; bit >= 0; bit--) {
            int zl = zeros[bit][lo], zr = zeros[bit][hi];
            if (k <= zr - zl) {
                lo = zl;
                hi = zr;
            } else {
                k -= zr - zl;
                value |= 1 << bit;
                lo = count[bit] + lo - zl;
                hi = count[bit] + hi - zr;
            }
        }
        answers.push_back(value <= m ? value : -1);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> nights(m);
    for (auto& p : nights) cin >> p.first >> p.second;
    vector<array<int, 3>> asks(q);
    for (auto& a : asks) cin >> a[0] >> a[1] >> a[2];
    for (int v : firstNights(n, nights, asks)) cout << v << '\n';
    return 0;
}
