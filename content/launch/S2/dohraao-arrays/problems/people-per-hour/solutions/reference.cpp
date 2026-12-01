#include <bits/stdc++.h>
using namespace std;

const int HOURS = 24;

// cnt[h] = how many visitors are inside during hour h. A visitor is inside in every hour s..e, both included.
vector<int> hourCounts(const vector<int>& starts, const vector<int>& ends) {
    vector<int> cnt(HOURS, 0);
    for (int k = 0; k < (int)starts.size(); k++) {
        int s = starts[k];
        int e = ends[k];  // viz: visitor
        for (int h = s; h <= e; h++) {
            cnt[h]++;
        }
    }
    return cnt;
}

// Only a strictly bigger count replaces best, so on a tie the smallest hour stays.
int busiestHour(const vector<int>& cnt) {
    int best = 0;
    for (int h = 1; h < HOURS; h++) {
        if (cnt[h] > cnt[best]) {
            best = h;  // viz: better
        }
    }
    return best;
}

// Every one of the 24 hours is checked, also the ones before the first visitor and after the last.
int emptyHours(const vector<int>& cnt) {
    int empty = 0;
    for (int h = 0; h < HOURS; h++) {
        if (cnt[h] == 0) empty++;
    }
    return empty;  // viz: empty
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> starts(n), ends(n);
    for (int k = 0; k < n; k++) cin >> starts[k] >> ends[k];
    vector<int> cnt = hourCounts(starts, ends);
    for (int h = 0; h < HOURS; h++) {
        if (h > 0) cout << ' ';
        cout << cnt[h];
    }
    cout << '\n' << busiestHour(cnt) << '\n' << emptyHours(cnt) << '\n';
    return 0;
}
