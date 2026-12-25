#include <bits/stdc++.h>
using namespace std;

// weight[i] and dest[i] belong to the parcel of station i, i = 1..n. Return {arrived, total weight}.
pair<int, long long> brakeVanLoad(int n, long long cap, const vector<int>& weight, const vector<int>& dest) {
    vector<long long> far(120001, 0);
    priority_queue<int> heap;
    long long load = 0, total = 0;
    int arrived = 0;
    for (int i = 1; i <= n; i++) {
        load -= far[i];
        heap.push((int)(((unsigned)dest[i] << 17) | (unsigned)i));  // viz: board
        far[dest[i]] += weight[i];
        load += weight[i];
        arrived++;
        total += weight[i];
        while (load > cap) {
            int j = heap.top() & 131071;  // viz: off
            heap.pop();
            load -= weight[j];
            far[dest[j]] -= weight[j];
            arrived--;
            total -= weight[j];
        }
    }
    return {arrived, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long cap;
    cin >> n >> cap;
    vector<int> weight(n + 1, 0), dest(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> weight[i] >> dest[i];
    auto [arrived, total] = brakeVanLoad(n, cap, weight, dest);
    cout << arrived << ' ' << total << '\n';
    return 0;
}
