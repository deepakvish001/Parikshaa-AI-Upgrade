#include <bits/stdc++.h>
using namespace std;

// WRONG: a pump counts as passed only if xs[i] < reach, so a bus that rolls in with an empty tank
// exactly at a pump is treated as stranded before it.
int fewestStops(long long dist, long long fuel, const vector<long long>& xs, const vector<long long>& gs) {
    long long reach = fuel;
    priority_queue<long long> heap;
    int stops = 0;
    size_t i = 0;
    while (reach < dist) {
        while (i < xs.size() && xs[i] < reach) {
            heap.push(gs[i]);
            i++;
        }
        if (heap.empty()) return -1;
        reach += heap.top();
        heap.pop();
        stops++;
    }
    return stops;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long dist, fuel;
        cin >> n >> dist >> fuel;
        vector<long long> xs(n), gs(n);
        for (int i = 0; i < n; i++) cin >> xs[i] >> gs[i];
        cout << fewestStops(dist, fuel, xs, gs) << '\n';
    }
    return 0;
}
