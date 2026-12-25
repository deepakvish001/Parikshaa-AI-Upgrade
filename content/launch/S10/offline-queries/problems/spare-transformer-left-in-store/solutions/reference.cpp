#include <bits/stdc++.h>
using namespace std;

int findAlive(vector<int>& nxt, int x) {
    while (nxt[x] != x) {
        nxt[x] = nxt[nxt[x]];
        x = nxt[x];
    }
    return x;
}

// transformer i has capacity cap[i] and leaves on day out[i].
vector<int> spareSizes(const vector<int>& cap, const vector<int>& out, const vector<int>& days, const vector<int>& needs) {
    int n = cap.size(), q = days.size();
    vector<pair<int, int>> items;
    for (int i = 0; i < n; i++) items.push_back({cap[i], out[i]});
    sort(items.begin(), items.end());
    vector<int> caps(n), leaving(n), nxt(n + 1), order(q), answer(q, -1);
    for (int i = 0; i < n; i++) caps[i] = items[i].first;
    iota(leaving.begin(), leaving.end(), 0);
    iota(nxt.begin(), nxt.end(), 0);
    iota(order.begin(), order.end(), 0);
    sort(leaving.begin(), leaving.end(), [&](int a, int b) { return items[a].second < items[b].second; });
    sort(order.begin(), order.end(), [&](int a, int b) { return days[a] < days[b]; });
    int gone = 0;
    for (int i : order) {
        while (gone < n && items[leaving[gone]].second <= days[i]) {
            int p = leaving[gone];
            nxt[p] = p + 1;  // viz: leave
            gone++;
        }
        int p = findAlive(nxt, lower_bound(caps.begin(), caps.end(), needs[i]) - caps.begin());
        answer[i] = p < n ? caps[p] : -1;  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> cap(n), out(n), days(q), needs(q);
    for (int& x : cap) cin >> x;
    for (int& x : out) cin >> x;
    for (int i = 0; i < q; i++) cin >> days[i] >> needs[i];
    for (int x : spareSizes(cap, out, days, needs)) cout << x << '\n';
    return 0;
}
