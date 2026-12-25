#include <bits/stdc++.h>
using namespace std;

// role[i] is 'S' or 'A'; slot i covers minutes l[i] up to, not including, r[i].
int earliestStart(int n, int p, int q, int d, const vector<char>& role, const vector<int>& l, const vector<int>& r) {
    vector<array<int, 3>> events;
    for (int i = 0; i < n; i++) {
        int s = role[i] == 'S', a = 1 - s;
        events.push_back({l[i], s, a});
        events.push_back({r[i], -s, -a});
    }
    sort(events.begin(), events.end());
    int surgeons = 0, others = 0, since = -1;
    size_t i = 0;
    while (i < events.size()) {
        int now = events[i][0];
        while (i < events.size() && events[i][0] == now) {
            surgeons += events[i][1];
            others += events[i][2];
            i++;
        }
        bool ok = surgeons >= p && others >= q;  // viz: look
        if (ok && since < 0) {
            since = now;
        } else if (!ok && since >= 0) {
            if (now - since >= d) return since;
            since = -1;
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p, q, d;
    cin >> n >> p >> q >> d;
    vector<char> role(n);
    vector<int> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> role[i] >> l[i] >> r[i];
    cout << earliestStart(n, p, q, d, role, l, r) << '\n';
    return 0;
}
