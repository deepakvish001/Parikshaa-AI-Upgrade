#include <bits/stdc++.h>
using namespace std;

// d[i], c[i]: minutes and cut-off of lot i+1. Return the smallest sum of finishing minutes, or -1.
long long leastBoard(const vector<int>& d, const vector<int>& c) {
    int n = d.size();
    vector<pair<int, int>> lots(n);
    long long clock = 0;
    int answer = 0;
    for (int i = 0; i < n; i++) {
        lots[i] = {c[i], d[i]};
        clock += d[i];
    }
    sort(lots.rbegin(), lots.rend());
    priority_queue<int> ready;
    int at = 0;
    for (int place = 0; place < n; place++) {
        while (at < n && lots[at].first >= clock) ready.push(lots[at++].second);
        if (ready.empty()) return -1;
        int longest = ready.top();
        ready.pop();
        answer += clock;
        clock -= longest;  // viz: last
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n), c(n);
    for (int& x : d) cin >> x;
    for (int& x : c) cin >> x;
    cout << leastBoard(d, c) << '\n';
    return 0;
}
