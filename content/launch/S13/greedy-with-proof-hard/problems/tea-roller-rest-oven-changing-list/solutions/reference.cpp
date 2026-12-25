#include <bits/stdc++.h>
using namespace std;

// Batches are 0-based in a, r, b; changes holds 1-based numbers. Return the q answers.
vector<long long> ovenTimes(int n, const vector<int>& a, const vector<int>& r, const vector<int>& b,
                            const vector<int>& changes) {
    vector<int> order(n), place(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) {
        bool lateX = a[x] > b[x], lateY = a[y] > b[y];
        if (lateX != lateY) return lateY;
        if (!lateX) return a[x] + r[x] < a[y] + r[y];
        return b[x] + r[x] > b[y] + r[y];
    });
    for (int p = 0; p < n; p++) place[order[p]] = p;
    int size = 1;
    while (size < n) size *= 2;
    vector<long long> roll(2 * size, 0), dry(2 * size, 0), fin(2 * size, 0), answers;
    for (int c : changes) {
        int i = c - 1, x = size + place[i];
        if (fin[x]) {
            roll[x] = dry[x] = fin[x] = 0;
        } else {
            roll[x] = a[i];
            dry[x] = b[i];
            fin[x] = (long long)a[i] + r[i] + b[i];
        }
        for (x /= 2; x; x /= 2) {
            int left = 2 * x, right = 2 * x + 1;
            roll[x] = roll[left] + roll[right];
            dry[x] = dry[left] + dry[right];
            fin[x] = max(fin[left] + dry[right], roll[left] + fin[right]);
        }
        answers.push_back(fin[1]);  // viz: change
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), r(n), b(n), changes(q);
    for (int i = 0; i < n; i++) cin >> a[i] >> r[i] >> b[i];
    for (int& c : changes) cin >> c;
    for (long long x : ovenTimes(n, a, r, b, changes)) cout << x << '\n';
    return 0;
}
