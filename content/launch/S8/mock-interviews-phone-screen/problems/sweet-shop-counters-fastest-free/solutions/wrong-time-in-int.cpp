#include <bits/stdc++.h>
using namespace std;

// speed[j] is for counter j (from 0 here). Return {last finish, busiest counter from 1}.
pair<long long, int> billingDay(int c, const vector<int>& speed, const vector<int>& arrive, const vector<int>& items) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> idle;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> busy;
    for (int j = 0; j < c; j++) idle.push({speed[j], j});
    vector<int> served(c, 0);
    long long now = 0, last = 0;
    for (size_t i = 0; i < arrive.size(); i++) {
        now = std::max<long long>(now, arrive[i]);
        if (idle.empty()) now = std::max(now, busy.top().first);
        while (!busy.empty() && busy.top().first <= now) {
            int j = busy.top().second;
            busy.pop();
            idle.push({speed[j], j});
        }
        int j = idle.top().second;
        idle.pop();
        long long end = (int)(now + (long long)items[i] * speed[j]);
        busy.push({end, j});  // viz: serve
        served[j]++;
        last = std::max(last, end);
    }
    int best = std::max_element(served.begin(), served.end()) - served.begin();
    return {last, best + 1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c, n;
    cin >> c >> n;
    vector<int> speed(c), arrive(n), items(n);
    for (int& s : speed) cin >> s;
    for (int i = 0; i < n; i++) cin >> arrive[i] >> items[i];
    auto [last, counter] = billingDay(c, speed, arrive, items);
    cout << last << ' ' << counter << '\n';
    return 0;
}
