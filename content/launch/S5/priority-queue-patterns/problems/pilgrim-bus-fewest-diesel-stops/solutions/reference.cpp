#include <bits/stdc++.h>
using namespace std;

// reach = the farthest km the bus can get to with the diesel taken so far.
// Every pump the bus has passed goes into a max-heap. When the bus cannot reach the destination,
// it "goes back in time" and takes the biggest pump it has passed.
int fewestStops(long long dist, long long fuel, const vector<long long>& xs, const vector<long long>& gs) {
    long long reach = fuel;
    priority_queue<long long> heap;
    int stops = 0;
    size_t i = 0;
    while (reach < dist) {
        while (i < xs.size() && xs[i] <= reach) {
            heap.push(gs[i]);  // viz: pass
            i++;
        }
        if (heap.empty()) return -1;
        reach += heap.top();
        heap.pop();
        stops++;  // viz: refuel
    }
    return stops;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long dist, fuel;
        cin >> n >> dist >> fuel;
        vector<long long> xs(n), gs(n);
        for (int i = 0; i < n; i++) cin >> xs[i] >> gs[i];
        out += to_string(fewestStops(dist, fuel, xs, gs));
        out += '\n';
    }
    cout << out;
    return 0;
}
