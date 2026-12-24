#include <bits/stdc++.h>
using namespace std;

int bestFood(int cap, const vector<int>& w, const vector<int>& p, const vector<int>& c, const vector<int>& q) {
    vector<int> best(cap + 1, 0), at(cap + 1), key(cap + 1);
    for (size_t i = 0; i < w.size(); i++) {
        int step = w[i], value = p[i], stock = c[i], pouch = q[i];
        int room = cap - pouch;
        vector<int> fresh = best;
        for (int r = 0; r < step && r <= room; r++) {
            int head = 0, tail = 0, j = 0;
            for (int y = r; y <= room; y += step, j++) {
                while (head < tail && at[head] < j - stock) head++;
                if (head < tail) fresh[y + pouch] = max(fresh[y + pouch], key[head] + j * value);
                int now = best[y] - j * value;
                while (tail > head && key[tail - 1] <= now) tail--;
                at[tail] = j;
                key[tail++] = now;  // viz: cell
            }
        }
        best = fresh;
    }
    return best[cap];
}

int main() {
    int n, cap;
    cin >> n >> cap;
    vector<int> w(n), p(n), c(n), q(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> p[i] >> c[i] >> q[i];
    cout << bestFood(cap, w, p, c, q) << '\n';
    return 0;
}
