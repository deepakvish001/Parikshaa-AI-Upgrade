#include <bits/stdc++.h>
using namespace std;

long long leastSteam(long long start, const vector<long long>& pos, const vector<long long>& loss) {
    int n = pos.size();
    vector<long long> total(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + loss[i];
    long long whole = total[n];
    vector<long long> left(n, 1000000000000000000LL);
    int after = lower_bound(pos.begin(), pos.end(), start) - pos.begin();
    int from = after < n && pos[after] == start ? after : after - 1;
    for (int i = from; i <= after; i++)
        if (i >= 0 && i < n) left[i] = (llabs(pos[i] - start) + 1) * whole;
    vector<long long> right = left;
    for (int size = 2; size <= n; size++) {
        for (int i = 0; i + size <= n; i++) {
            int j = i + size - 1;
            long long rest = whole - (total[j + 1] - total[i + 1]);
            long long nl = min(left[i + 1] + (pos[i + 1] - pos[i] + 1) * rest, right[i + 1] + (pos[j] - pos[i] + 1) * rest);
            rest = whole - (total[j] - total[i]);
            long long nr = min(right[i] + (pos[j] - pos[j - 1] + 1) * rest, left[i] + (pos[j] - pos[i] + 1) * rest);
            left[i] = nl;
            right[i] = nr;  // viz: block
        }
    }
    return min(left[0], right[0]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long start;
    cin >> n >> start;
    vector<long long> pos(n), loss(n);
    for (int i = 0; i < n; i++) cin >> pos[i] >> loss[i];
    cout << leastSteam(start, pos, loss) << '\n';
    return 0;
}
