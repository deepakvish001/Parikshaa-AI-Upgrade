#include <bits/stdc++.h>
using namespace std;

// nxt[i] and star[i] belong to enclosure i (index 0 is unused). Return the total stars.
long long rideStars(int start, long long k, const vector<int>& nxt, const vector<int>& star) {
    vector<int> when(nxt.size(), -1);
    vector<long long> before(1, 0);
    int at = start;
    while (at != 0 && when[at] < 0 && (long long)before.size() - 1 < k) {
        when[at] = before.size() - 1;  // viz: visit
        before.push_back(before.back() + star[at]);
        at = nxt[at];
    }
    long long done = before.size() - 1;
    if (at == 0 || done == k) return before[done];
    long long first = when[at], size = done - first;
    long long loops = (k - first) / size, rest = (k - first) % size;
    return before[first] + loops * (before[done] - before[first]) + before[first + rest] - before[first];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, start;
    long long k;
    cin >> n >> start >> k;
    vector<int> nxt(n + 1, 0), star(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    for (int i = 1; i <= n; i++) cin >> star[i];
    cout << rideStars(start, k, nxt, star) << '\n';
    return 0;
}
