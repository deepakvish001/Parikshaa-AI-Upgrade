#include <bits/stdc++.h>
using namespace std;

// a[i] calls close the complaint of customer i + 1. Return the closing call of each.
vector<long long> closingCall(const vector<int>& a) {
    int n = a.size();
    vector<int> tree(n + 1, 0), order(n);
    for (int i = 1; i <= n; i++) tree[i] = i & -i;
    for (int i = 0; i < n; i++) order[i] = i;
    stable_sort(order.begin(), order.end(), [&](int x, int y) { return a[x] < a[y]; });
    vector<long long> done(n);
    long long closedSum = 0;
    int at = 0;
    vector<int> need(a.begin(), a.end());
    long long call = 0, open = n;
    for (int turn = 0; open > 0; turn++)
        for (int k = 0; k < n; k++) {
            int i = turn % 2 == 0 ? k : n - 1 - k;
            if (need[i] == 0) continue;
            call++;
            if (--need[i] == 0) { done[i] = call; open--; }
        }
    at = n;
    while (at < n) {
        long long v = a[order[at]];
        int end = at;
        while (end < n && a[order[end]] == v) end++;
        int alive = n - at;
        long long before = closedSum + alive * (v - 1);
        for (int t = at; t < end; t++) {
            int i = order[t];
            int left = 0;  // viz: ask
            for (int x = i + 1; x; x &= x - 1) left += tree[x];
            done[i] = before + (v % 2 == 1 ? left : alive - left + 1);
        }
        for (int t = at; t < end; t++)
            for (int x = order[t] + 1; x <= n; x += x & -x) tree[x]--;
        closedSum += v * (end - at);
        at = end;
    }
    return done;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    for (long long x : closingCall(a)) cout << x << ' ';
    cout << '\n';
    return 0;
}
