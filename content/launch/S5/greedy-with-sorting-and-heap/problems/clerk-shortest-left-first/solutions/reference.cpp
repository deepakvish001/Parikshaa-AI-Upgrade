#include <bits/stdc++.h>
using namespace std;

// Request i arrives at minute arrive[i] and needs need[i] minutes of work.
// The clerk may pause a request at any moment and switch to another one.
// Rule: always work on the waiting request with the least work LEFT.
long long smallestTotal(const vector<long long>& arrive, const vector<long long>& need) {
    int n = arrive.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return arrive[a] < arrive[b]; });
    priority_queue<long long, vector<long long>, greater<long long>> left;  // work left, smallest first
    int i = 0;
    long long time = 0, total = 0;
    while (i < n || !left.empty()) {
        if (left.empty() && time < arrive[order[i]]) {
            time = arrive[order[i]];  // nobody is waiting: jump to the next arrival
        }
        while (i < n && arrive[order[i]] <= time) {
            left.push(need[order[i]]);
            i++;
        }
        long long rem = left.top();
        left.pop();
        if (i == n || time + rem <= arrive[order[i]]) {
            time += rem;
            total += time;  // viz: finish
        } else {
            long long nxt = arrive[order[i]];
            rem -= nxt - time;
            time = nxt;
            left.push(rem);  // viz: pause
        }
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
