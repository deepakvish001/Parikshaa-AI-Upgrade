#include <bits/stdc++.h>
using namespace std;

// Return the smallest cost, or -1 if it is above limit.
int matchCost(const string& a, const string& b, int change, int open, int step, int limit) {
    int n = a.size(), m = b.size();
    int width = max(0, (limit - open) / step);
    if (abs(n - m) > width) return -1;
    int mid = width + 1, cells = 2 * width + 3, goal = mid + n - m;
    // [cost][mid + d]: furthest position in A with d = i - j, -1 for none
    vector<vector<int>> all(limit + 1, vector<int>(cells, -1)), inA = all, inB = all;
    auto slide = [&](int i, int j) {
        while (i + 8 <= n && j + 8 <= m && memcmp(&a[i], &b[j], 8) == 0) i += 8, j += 8;
        while (i < n && j < m && a[i] == b[j]) i++, j++;
        return i;
    };
    for (int c = 0; c <= limit; c++) {
        vector<int>& row = all[c];
        if (c > 0) row = all[c - 1];
        int reach = min(width, max(0, c - open) / step);
        for (int at = mid - reach; at <= mid + reach; at++) {
            int d = at - mid, old = row[at], far = c == 0 ? 0 : old;
            if (c >= change) {
                int x = all[c - change][at];
                if (x >= 0 && x >= far && x < n && x - d < m) far = x + 1;
            }
            if (c >= open + step) {
                const vector<int>& fresh = all[c - open - step];
                int x = max(fresh[at - 1], inA[c - step][at - 1]);
                if (x >= 0 && x < n) {
                    inA[c][at] = x + 1;
                    far = max(far, x + 1);
                }
                x = max(fresh[at + 1], inB[c - step][at + 1]);
                if (x >= 0 && x - d <= m) {
                    inB[c][at] = x;
                    far = max(far, x);
                }
            }
            if (inA[c][at] < far) inA[c][at] = -1;
            if (inB[c][at] < far) inB[c][at] = -1;
            if (far > old) row[at] = slide(far, far - d);
        }
        int end = row[goal];  // viz: level
        if (end == n) return c;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, change, open, step, limit;
    string a, b;
    cin >> n >> m >> change >> open >> step >> limit >> a >> b;
    cout << matchCost(a, b, change, open, step, limit) << '\n';
    return 0;
}
