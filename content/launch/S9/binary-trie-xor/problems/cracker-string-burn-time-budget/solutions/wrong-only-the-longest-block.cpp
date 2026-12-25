#include <bits/stdc++.h>
using namespace std;

static int child[2100100][2], alive_[2100100];
static int used = 1;

static void change(int value, int step) {
    int node = 0;
    for (int b = 19; b >= 0; b--) {
        int bit = (value >> b) & 1;
        if (!child[node][bit]) child[node][bit] = used++;
        node = child[node][bit];
        alive_[node] += step;
    }
}

int bestShow(int n, int T, const vector<int>& c, const vector<int>& t) {
    vector<int> pre(n + 1, 0), spent(n + 1, 0);
    change(0, 1);
    int left = 0, best = -1;
    for (int end = 1; end <= n; end++) {
        pre[end] = pre[end - 1] ^ c[end - 1];
        spent[end] = spent[end - 1] + t[end - 1];
        while (left < end && spent[end] - spent[left] > T) {
            change(pre[left], -1);  // viz: drop
            left++;
        }
        if (left < end) {
            int node = 0, found = 0;
            for (int b = 19; b >= 0; b--) {
                int bit = 1 - ((pre[end] >> b) & 1);
                int nxt = child[node][bit];
                if (nxt && alive_[nxt]) {
                    found |= 1 << b;
                    node = nxt;
                } else {
                    node = child[node][1 - bit];
                }
            }
            best = std::max(best, pre[end] ^ pre[left]);
        }
        change(pre[end], 1);  // viz: add
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<int> c(n), t(n);
    for (int& x : c) cin >> x;
    for (int& x : t) cin >> x;
    cout << bestShow(n, T, c, t) << '\n';
    return 0;
}
