#include <bits/stdc++.h>
using namespace std;

// Stall i gives its stamp on every day from starts[i] to ends[i]. One stamp per day.
// Walk the days in order. On each day, of all open stalls not yet visited,
// visit the one that closes first: it has the least time left.
int mostStamps(const vector<long long>& starts, const vector<long long>& ends) {
    int n = starts.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return starts[a] < starts[b]; });
    priority_queue<long long, vector<long long>, greater<long long>> openEnds;  // min-heap of last days
    int i = 0;
    long long day = 0;
    int stamps = 0;
    while (i < n || !openEnds.empty()) {
        if (openEnds.empty() && i < n && day < starts[order[i]]) {
            day = starts[order[i]];  // nothing is open: jump to the next opening day
        }
        while (i < n && starts[order[i]] <= day) {
            openEnds.push(ends[order[i]]);
            i++;
        }
        while (!openEnds.empty() && openEnds.top() < day) {
            openEnds.pop();  // viz: expire
        }
        if (!openEnds.empty()) {
            openEnds.pop();
            stamps++;  // viz: take
            day++;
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
