#include <bits/stdc++.h>
using namespace std;

// Event i is (type[i], a[i], b[i]); b[i] is 0 for types 1 and 2. Return the answers of type 3.
vector<int> closestGaps(int m, const vector<int>& years, const vector<int>& type, const vector<int>& a, const vector<int>& b) {
    const int S = 224;
    vector<int> have(m + 1, 0), block(m / S + 1, 0), before(m / S + 2, 0), out;
    vector<unsigned char> gap(m + 1, 1);
    gap[0] = 0;
    for (int y : years) {
        have[y]++;
        gap[y] = 0;
    }
    for (int y = 1; y <= m; y++) block[y / S] += gap[y];
    auto upto = [&](int i) {
        int j = i / S, total = before[j];
        for (int y = j * S; y <= i; y++) total += gap[y];
        return total;
    };
    for (size_t e = 0; e < type.size(); e++) {
        int t = type[e], x = a[e], k = b[e];
        if (t == 1) {
            if (have[x] == 0) {
                gap[x] = 0;
                block[x / S]--;
            }
            have[x]++;  // viz: add
        } else if (t == 2) {
            have[x]--;  // viz: take
            if (have[x] == 0) {
                gap[x] = 1;
                block[x / S]++;
            }
        } else {
            for (size_t j = 0; j < block.size(); j++) before[j + 1] = before[j] + block[j];
            int found = -1;
            if (before[block.size()] >= k) {
                int low = 0, high = m;
                while (low < high) {
                    int mid = (low + high) / 2;
                    if (upto(min(m, x + mid)) - upto(max(0, x - mid - 1)) >= k) high = mid;
                    else low = mid + 1;
                }
                int d = low;
                int inside = d ? upto(min(m, x + d - 1)) - upto(max(0, x - d)) : 0;
                if (x - d >= 1 && gap[x - d] && k == inside + 1) found = x - d;
                else found = x + d;
            }
            out.push_back(found);  // viz: ask
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, q;
    cin >> m >> n >> q;
    vector<int> years(n), type(q), a(q), b(q, 0);
    for (int& y : years) cin >> y;
    for (int i = 0; i < q; i++) {
        cin >> type[i] >> a[i];
        if (type[i] == 3) cin >> b[i];
    }
    for (int v : closestGaps(m, years, type, a, b)) cout << v << '\n';
    return 0;
}
