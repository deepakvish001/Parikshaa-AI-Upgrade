#include <bits/stdc++.h>
using namespace std;

// a[i] is the shade of tile i + 1. Return the number of choices (i, j, r).
long long countCuts(int n, const vector<int>& a) {
    int m = n + 1;
    vector<int> prefix(m, 0);
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
    vector<int> order(m), nextOrder(m), starts = {0}, nextStarts, upto(2 * m), zeros(m), ones(m);
    for (int i = 0; i < m; i++) order[i] = i;
    long long total = 0;
    for (int h = 29; h >= 0; h--) {
        int seen[2] = {0, 0};
        for (int i = 0; i < m; i++) {
            seen[(prefix[i] >> h) & 1]++;
            upto[2 * i] = seen[0];
            upto[2 * i + 1] = seen[1];
        }
        nextStarts.clear();
        int filled = 0;
        for (size_t g = 0; g < starts.size(); g++) {
            int first = starts[g], last = g + 1 < starts.size() ? starts[g + 1] : m;
            long long cnt[2] = {0, 0}, summed[2] = {0, 0};
            int z = 0, o = 0;
            for (int at = first; at < last; at++) {
                int r = order[at];
                int own = (prefix[r] >> h) & 1, other = own ^ 1;
                total += cnt[other] * upto[2 * r + other] - summed[other];  // viz: pair
                cnt[own]++;
                summed[own] += upto[2 * r + own];
                if (own) ones[o++] = r;
                else zeros[z++] = r;
            }
            if (z) {
                nextStarts.push_back(filled);
                for (int i = 0; i < z; i++) nextOrder[filled++] = zeros[i];
            }
            if (o) {
                nextStarts.push_back(filled);
                for (int i = 0; i < o; i++) nextOrder[filled++] = ones[i];
            }
        }
        swap(order, nextOrder);
        swap(starts, nextStarts);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << countCuts(n, a) << '\n';
    return 0;
}
