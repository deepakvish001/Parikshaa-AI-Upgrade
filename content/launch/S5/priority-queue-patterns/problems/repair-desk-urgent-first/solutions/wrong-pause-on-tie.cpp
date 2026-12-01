#include <bits/stdc++.h>
using namespace std;

struct DayResult {
    vector<int> done;
    long long totalWait;
    int pauses;
};

// WRONG: pauses the running repair when the new phone is AT LEAST as urgent; on equal urgency the job
// that arrived earlier must keep going.
// Job j comes first in the order (-urg, arrive, j): more urgent, then earlier, then smaller number.
// Event loop: the technician works on `running` until it finishes or until the next arrival,
// whichever is first. At an arrival, if the best waiting job comes before `running`, he pauses it.
// A paused job goes back into the heap with the minutes it still needs (rem).
DayResult runDesk(const vector<long long>& arrive, const vector<long long>& need, const vector<long long>& urg) {
    int n = arrive.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (arrive[a] != arrive[b]) return arrive[a] < arrive[b];
        return a < b;
    });
    typedef tuple<long long, long long, int> Key;  // (-urgency, arrival, job): smaller comes first
    auto key = [&](int j) { return Key(-urg[j], arrive[j], j); };
    priority_queue<Key, vector<Key>, greater<Key>> heap;
    vector<long long> rem(need);
    DayResult r{{}, 0, 0};
    long long now = 0;
    int nxt = 0, running = -1;
    while ((int)r.done.size() < n) {
        if (running == -1) {
            if (heap.empty() && nxt < n) now = max(now, arrive[order[nxt]]);  // idle until the next arrival
            while (nxt < n && arrive[order[nxt]] <= now) heap.push(key(order[nxt++]));
            running = get<2>(heap.top());
            heap.pop();
        }
        long long end = now + rem[running];
        if (nxt == n || end <= arrive[order[nxt]]) {
            now = end;
            rem[running] = 0;
            r.done.push_back(running + 1);
            r.totalWait += now - arrive[running] - need[running];
            running = -1;
        } else {
            long long t = arrive[order[nxt]];
            rem[running] -= t - now;
            now = t;
            while (nxt < n && arrive[order[nxt]] == now) heap.push(key(order[nxt++]));
            if (urg[get<2>(heap.top())] >= urg[running]) {  // WRONG: an equal urgency also pauses
                heap.push(key(running));
                r.pauses++;
                running = -1;
            }
        }
    }
    return r;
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
        vector<long long> arrive(n), need(n), urg(n);
        for (int j = 0; j < n; j++) cin >> arrive[j] >> need[j] >> urg[j];
        DayResult r = runDesk(arrive, need, urg);
        for (int q = 0; q < n; q++) {
            if (q) out += ' ';
            out += to_string(r.done[q]);
        }
        out += '\n';
        out += to_string(r.totalWait) + " " + to_string(r.pauses) + "\n";
    }
    cout << out;
    return 0;
}
