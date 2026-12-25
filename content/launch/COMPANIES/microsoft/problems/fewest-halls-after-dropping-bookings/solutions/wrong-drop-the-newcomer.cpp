#include <bits/stdc++.h>
using namespace std;

int fewestHalls(int n, int k, const vector<int>& start, const vector<int>& end, const vector<int>& fixed) {
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int x, int y) { return start[x] < start[y]; });
    auto possible = [&](int halls) {
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> running;
        priority_queue<pair<int, int>> droppable;
        vector<char> dropped(n, 0);
        int alive = 0, used = 0;
        for (int i : order) {
            int s = start[i];
            while (!running.empty() && running.top().first <= s) {
                if (!dropped[running.top().second]) alive--;
                running.pop();
            }
            running.push({end[i], i});
            if (!fixed[i]) droppable.push({end[i], i});
            alive++;  // viz: take
            if (alive > halls) {
                if (!fixed[i] && used < k) {
                    dropped[i] = 1;
                    used++;
                    alive--;
                    continue;
                }
                if (droppable.empty() || droppable.top().first <= s || used == k) return false;
                dropped[droppable.top().second] = 1;
                droppable.pop();
                used++;
                alive--;
            }
        }
        return true;
    };
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (possible(mid)) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> start(n), end(n), fixed(n);
    for (int i = 0; i < n; i++) cin >> start[i] >> end[i] >> fixed[i];
    cout << fewestHalls(n, k, start, end, fixed) << '\n';
    return 0;
}
