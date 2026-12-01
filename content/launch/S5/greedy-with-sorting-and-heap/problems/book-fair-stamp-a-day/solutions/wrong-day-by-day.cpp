#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): the right greedy, but it walks every single day, one by one,
// even through long stretches when no stall is open. Days go up to 10^9.
int mostStamps(const vector<long long>& starts, const vector<long long>& ends) {
    int n = starts.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return starts[a] < starts[b]; });
    priority_queue<long long, vector<long long>, greater<long long>> openEnds;
    int i = 0, stamps = 0;
    for (long long day = 1; i < n || !openEnds.empty(); day++) {
        while (i < n && starts[order[i]] <= day) openEnds.push(ends[order[i++]]);
        while (!openEnds.empty() && openEnds.top() < day) openEnds.pop();
        if (!openEnds.empty()) {
            openEnds.pop();
            stamps++;
        }
    }
    return stamps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> starts(n), ends(n);
        for (int j = 0; j < n; j++) cin >> starts[j] >> ends[j];
        out += to_string(mostStamps(starts, ends));
        out += '\n';
    }
    cout << out;
    return 0;
}
