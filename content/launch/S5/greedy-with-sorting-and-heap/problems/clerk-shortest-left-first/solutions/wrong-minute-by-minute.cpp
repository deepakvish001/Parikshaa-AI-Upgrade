#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): the right rule, but simulated one minute at a time.
// The work adds up to about 4 * 10^10 minutes, and the arrivals reach 10^9.
long long smallestTotal(const vector<long long>& arrive, const vector<long long>& need) {
    int n = arrive.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return arrive[a] < arrive[b]; });
    priority_queue<long long, vector<long long>, greater<long long>> left;
    int i = 0;
    long long total = 0;
    for (long long time = 0; i < n || !left.empty(); time++) {
        while (i < n && arrive[order[i]] <= time) left.push(need[order[i++]]);
        if (left.empty()) continue;
        long long rem = left.top() - 1;  // one minute of work on the shortest
        left.pop();
        if (rem == 0) total += time + 1;
        else left.push(rem);
    }
    return total;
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
        vector<long long> arrive(n), need(n);
        for (int j = 0; j < n; j++) cin >> arrive[j] >> need[j];
        out += to_string(smallestTotal(arrive, need));
        out += '\n';
    }
    cout << out;
    return 0;
}
