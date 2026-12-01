#include <bits/stdc++.h>
using namespace std;

struct Result {
    long long totalWait, lastEnd;
    int busiest;
};

// Jobs go in order of arrival minute, and on a tie in order of job number.
// freeM: a min-heap of the numbers of free machines.
// busy: a min-heap of (minute the machine becomes free, machine number); pairs compare time first, then number.
Result runShop(int m, const vector<long long>& arrive, const vector<long long>& dur) {
    int n = arrive.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (arrive[a] != arrive[b]) return arrive[a] < arrive[b];
        return a < b;
    });
    priority_queue<int, vector<int>, greater<int>> freeM;
    for (int id = 1; id <= m; id++) freeM.push(id);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> busy;
    vector<int> jobsDone(m + 1, 0);
    long long totalWait = 0, lastEnd = 0;
    for (int job : order) {
        long long s = arrive[job], d = dur[job];
        while (!busy.empty() && busy.top().first <= s) {
            freeM.push(busy.top().second);
            busy.pop();
        }
        int mid;
        long long start;
        if (!freeM.empty()) {
            mid = freeM.top();
            freeM.pop();
            start = s;  // viz: free
        } else {
            mid = busy.top().second;
            long long end = busy.top().first;
            busy.pop();
            start = end;  // viz: wait
        }
        totalWait += start - s;
        busy.push({start + d, mid});
        jobsDone[mid]++;
        lastEnd = max(lastEnd, start + d);
    }
    int busiest = 1;
    for (int id = 2; id <= m; id++)
        if (jobsDone[id] > jobsDone[busiest]) busiest = id;
    return {totalWait, lastEnd, busiest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<long long> arrive(n), dur(n);
        for (int j = 0; j < n; j++) cin >> arrive[j] >> dur[j];
        Result r = runShop(m, arrive, dur);
        out += to_string(r.totalWait) + " " + to_string(r.lastEnd) + " " + to_string(r.busiest) + "\n";
    }
    cout << out;
    return 0;
}
