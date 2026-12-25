#include <bits/stdc++.h>
using namespace std;

// a[1..n] are the points, a[0] is unused. Return the first mover's lead.
long long bestLead(int n, int k, const vector<long long>& a) {
    vector<long long> best(n + 2, 0), second(n + 2, 0);
    vector<int> head(n + 1, 0), nxt(n + 1, 0);
    priority_queue<pair<long long, int>> heap;
    for (int i = n; i >= 1; i--) {
        bool late = i < n && second[i + 1] > best[i + 1];
        if (i < n && !late) heap.push({a[i + 1] - best[i + 1], i + 1});
        while (!heap.empty() && heap.top().second > i + k) heap.pop();
        long long first = LLONG_MIN, other = LLONG_MIN;
        int source = 0;
        auto offer = [&](long long value, int j) {
            if (value > first) {
                if (j != source) other = first;
                first = value;
                source = j;
            } else if (j != source && value > other) {
                other = value;
            }
        };
        if (!heap.empty()) {
            auto top = heap.top();
            heap.pop();
            offer(top.first, top.second);
            while (!heap.empty() && heap.top().second > i + k) heap.pop();
            if (!heap.empty()) offer(heap.top().first, heap.top().second);
            heap.push(top);
        }
        for (int j = head[i]; j; j = nxt[j]) offer(a[j] - second[j], j);
        if (late) heap.push({a[i + 1] - best[i + 1], i + 1});
        if (first == LLONG_MIN) continue;
        best[i] = first;  // viz: back
        second[i] = other == LLONG_MIN ? first : other;
        int before = 2 * i - source;
        if (before >= 1) {
            nxt[i] = head[before];
            head[before] = i;
        }
    }
    return best[1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    cout << bestLead(n, k, a) << '\n';
    return 0;
}
