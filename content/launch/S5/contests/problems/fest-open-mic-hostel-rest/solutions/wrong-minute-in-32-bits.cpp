#include <bits/stdc++.h>
using namespace std;

// t and h have n entries, in sheet order. Return the starting minute of each act.
vector<long long> stageTimes(int n, int k, const vector<int>& t, const vector<int>& h) {
    vector<long long> start(n, 0);
    unordered_map<int, int> idOf;
    idOf.reserve(2 * n);
    vector<int> group(n);
    for (int i = 0; i < n; i++) group[i] = idOf.emplace(h[i], (int)idOf.size()).first->second;
    vector<queue<int>> line(idOf.size());
    vector<char> resting(idOf.size(), 0);
    queue<pair<long long, int>> cooling;
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> ready;
    int minute = 0;
    int signedUp = 0, done = 0;
    while (done < n) {
        while (signedUp < n && t[signedUp] <= minute) {
            int g = group[signedUp];
            line[g].push(signedUp);
            if (line[g].size() == 1 && !resting[g]) ready.push({signedUp, g});
            signedUp++;
        }
        while (!cooling.empty() && cooling.front().first <= minute) {
            int g = cooling.front().second;
            cooling.pop();
            resting[g] = 0;
            if (!line[g].empty()) ready.push({line[g].front(), g});
        }
        if (ready.empty()) {
            long long jump = LLONG_MAX;
            if (signedUp < n) jump = t[signedUp];
            if (!cooling.empty()) jump = min(jump, (long long)cooling.front().first);
            minute = jump;  // viz: jump
            continue;
        }
        auto [act, g] = ready.top();
        ready.pop();
        line[g].pop();
        start[act] = minute;  // viz: play
        resting[g] = 1;
        cooling.push({(int)((unsigned)minute + k + 1), g});
        minute++;
        done++;
    }
    return start;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> t(n), h(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> h[i];
    vector<long long> start = stageTimes(n, k, t, h);
    for (int i = 0; i < n; i++) cout << start[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
