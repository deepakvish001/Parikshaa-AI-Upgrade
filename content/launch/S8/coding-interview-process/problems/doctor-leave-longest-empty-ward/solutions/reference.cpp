#include <bits/stdc++.h>
using namespace std;

// shifts[i] = {start, end} of doctor i + 1. Return {length, doctor}.
pair<int, int> worstLeave(int day, const vector<pair<int, int>>& shifts) {
    int n = shifts.size();
    vector<array<int, 3>> events;
    for (int i = 0; i < n; i++) {
        events.push_back({shifts[i].first, 1, i + 1});
        events.push_back({shifts[i].second, -1, i + 1});
    }
    sort(events.begin(), events.end());
    vector<int> best(n + 1, 0);
    int count_ = 0, mix = 0, owner = 0, run = 0, zeros = 0, freeRun = 0;
    int at = 0, k = 0;
    while (at < day) {
        while (k < (int)events.size() && events[k][0] == at) {
            count_ += events[k][1];
            mix ^= events[k][2];
            k++;
        }
        int nxt = k < (int)events.size() ? events[k][0] : day;
        int length = nxt - at;
        if (count_ == 0) {
            zeros += length;
            run += length;
            freeRun = max(freeRun, zeros);
        } else if (count_ == 1) {
            if (owner != 0 && owner != mix) run = zeros;
            owner = mix;
            run += length;
            zeros = 0;
        } else {
            owner = run = zeros = 0;
        }
        best[owner] = max(best[owner], run);
        at = nxt;  // viz: piece
    }
    int answer = -1, doctor = 0;
    for (int i = 1; i <= n; i++) {
        if (max(freeRun, best[i]) > answer) {
            answer = max(freeRun, best[i]);
            doctor = i;
        }
    }
    return {answer, doctor};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int day, n;
    cin >> day >> n;
    vector<pair<int, int>> shifts(n);
    for (auto& s : shifts) cin >> s.first >> s.second;
    auto [length, doctor] = worstLeave(day, shifts);
    cout << length << ' ' << doctor << '\n';
    return 0;
}
