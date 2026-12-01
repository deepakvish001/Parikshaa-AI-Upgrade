#include <bits/stdc++.h>
using namespace std;

// Wrong: pauses and switches, but picks the request with the smallest TOTAL work,
// not the smallest work left. A long request that is almost done loses to a new,
// medium one.
long long smallestTotal(const vector<long long>& arrive, const vector<long long>& need) {
    int n = arrive.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return arrive[a] < arrive[b]; });
    // (total work, work left), smallest total first
    priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<>> pq;
    int i = 0;
    long long time = 0, total = 0;
    while (i < n || !pq.empty()) {
        if (pq.empty() && time < arrive[order[i]]) time = arrive[order[i]];
        while (i < n && arrive[order[i]] <= time) {
            pq.push({need[order[i]], need[order[i]]});
            i++;
        }
        auto [full, rem] = pq.top();
        pq.pop();
        if (i == n || time + rem <= arrive[order[i]]) {
            time += rem;
            total += time;
        } else {
            long long nxt = arrive[order[i]];
            rem -= nxt - time;
            time = nxt;
            pq.push({full, rem});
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
