#include <bits/stdc++.h>
using namespace std;

typedef priority_queue<long long, vector<long long>, greater<long long>> Heap;

// Takes `much` slope from the outer end of the function; returns the place of the last cut.
long long cut(Heap& heap, vector<int>& amount, int much, long long place) {
    while (much > 0) {
        long long code = heap.top();
        int i = code & 65535, part = min(much, amount[i]);
        if (part > 0) {
            amount[i] -= part;
            much -= part;
            place = code >> 16;
        }
        if (amount[i] == 0) heap.pop();
    }
    return place;
}

// Return the n temperatures with the smallest total loss.
vector<int> heatPlan(int n, const vector<int>& best, const vector<int>& weight, const vector<int>& change) {
    vector<int> amount(n), least(n), most(n), plan(n);
    Heap cold, hot;  // the same bend points, coldest first and hottest first
    int left = 0, right = 0;  // slopes at the far left and the far right
    for (int i = 0; i < n; i++) {
        amount[i] = 2 * weight[i];
        cold.push(best[i] * 65536LL + i);
        hot.push(-best[i] * 65536LL + i);
        int limit = i + 1 < n ? change[i] : 0;
        left -= weight[i];
        right += weight[i];
        least[i] = cut(cold, amount, -limit - left, 1);
        most[i] = -cut(hot, amount, right - limit, -1000000);  // viz: batch
        left = max(left, -limit);
        right = min(right, limit);
    }
    int x = best[n - 1];
    plan[n - 1] = x;
    for (int i = n - 2; i >= 0; i--) {
        x = min(max(x, least[i]), most[i]);
        plan[i] = x;
    }
    return plan;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> best(n), weight(n), change(n - 1);
    for (auto* v : {&best, &weight, &change})
        for (int& x : *v) cin >> x;
    vector<int> plan = heatPlan(n, best, weight, change);
    long long loss = 0;
    for (int i = 0; i < n; i++) {
        loss += (long long)abs(plan[i] - best[i]) * weight[i];
        if (i + 1 < n) loss += (long long)abs(plan[i + 1] - plan[i]) * change[i];
    }
    cout << loss << '\n';
    for (int i = 0; i < n; i++) cout << plan[i] << " \n"[i == n - 1];
    return 0;
}
