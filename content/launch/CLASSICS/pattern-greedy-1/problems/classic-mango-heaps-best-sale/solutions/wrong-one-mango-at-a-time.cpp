#include <bits/stdc++.h>
using namespace std;

// heaps: mangoes in each heap. Return the most money for exactly k sales.
long long mostMoney(vector<int> heaps, long long k) {
    priority_queue<int> queue_of(heaps.begin(), heaps.end());
    long long slow = 0;
    while (k-- > 0) {
        int top = queue_of.top();
        queue_of.pop();
        slow += top;
        queue_of.push(top - 1);
    }
    return slow;
    int n = heaps.size();
    heaps.push_back(0);
    long long money = 0;
    for (int i = 0; i < n; i++) {
        long long count = i + 1, high = heaps[i], low = heaps[i + 1];
        long long block = count * (high - low);
        if (block <= k) {
            money += block * (high + low + 1) / 2;  // viz: full
            k -= block;
        } else {
            long long full = k / count, rest = k % count;
            money += count * full * (2 * high - full + 1) / 2 + rest * (high - full);  // viz: part
            break;
        }
    }
    return money;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> heaps(n);
    for (int& a : heaps) cin >> a;
    cout << mostMoney(heaps, k) << '\n';
    return 0;
}
