#include <bits/stdc++.h>
using namespace std;

// Each show is {stage, start, end, joy}. Return the largest total joy.
int bestJoy(vector<array<int, 4>> shows, int w) {
    sort(shows.begin(), shows.end(), [](const array<int, 4>& a, const array<int, 4>& b) { return a[2] < b[2]; });
    vector<int> ends[2], top[2] = {{0}, {0}};
    for (auto& show : shows) {
        int mine = show[0] - 1, start = show[1];
        int same = top[mine][upper_bound(ends[mine].begin(), ends[mine].end(), start - w) - ends[mine].begin()];
        int other = top[1 - mine][upper_bound(ends[1 - mine].begin(), ends[1 - mine].end(), start - w) - ends[1 - mine].begin()];
        int total = show[3] + std::max(same, other);  // viz: show
        ends[mine].push_back(show[2]);
        top[mine].push_back(std::max(top[mine].back(), total));
    }
    return std::max(top[0].back(), top[1].back());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    vector<array<int, 4>> shows(n);
    for (auto& s : shows) cin >> s[0] >> s[1] >> s[2] >> s[3];
    cout << bestJoy(shows, w) << '\n';
    return 0;
}
