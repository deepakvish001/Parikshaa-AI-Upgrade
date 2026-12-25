#include <bits/stdc++.h>
using namespace std;

// Return {length, start} of the shortest stretch that can make t, or {-1, -1}.
pair<int, int> shortestStretch(int n, int t, const vector<int>& a) {
    int code[30] = {0}, pos[30] = {0};
    pair<int, int> best = {-1, -1};
    for (int right = 1; right <= n; right++) {
        int x = a[right - 1], where = right;
        for (int bit = 29; bit >= 0; bit--) {
            if (!((x >> bit) & 1)) continue;
            if (!code[bit]) {
                code[bit] = x;
                pos[bit] = where;
                break;
            }
            if (pos[bit] < where) {
                swap(code[bit], x);
                swap(pos[bit], where);
            }
            x ^= code[bit];
        }
        int rest = t, left = right;
        for (int bit = 29; bit >= 0; bit--) {
            if (((rest >> bit) & 1) && code[bit]) {
                rest ^= code[bit];
                left = std::min(left, pos[bit]);
            }
        }
        if (rest == 0 && (best.first < 0 || right - left + 1 < best.first)) best = {right - left + 1, left};  // viz: end
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    auto [length, start] = shortestStretch(n, t, a);
    if (length < 0) cout << -1 << '\n';
    else cout << length << ' ' << start << '\n';
    return 0;
}
