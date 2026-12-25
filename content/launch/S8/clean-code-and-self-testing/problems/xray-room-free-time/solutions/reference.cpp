#include <bits/stdc++.h>
using namespace std;

// bookings holds {l, r}. Return {total free, longest free}.
pair<int, int> freeTime(int start, int end, vector<pair<int, int>> bookings) {
    sort(bookings.begin(), bookings.end());
    int total = 0, longest = 0, busyUntil = start;
    for (const auto& [from, to] : bookings) {
        const int l = max(from, start), r = min(to, end);
        if (l >= r) continue;
        if (l > busyUntil) {
            total += l - busyUntil;  // viz: gap
            longest = max(longest, l - busyUntil);
        }
        busyUntil = max(busyUntil, r);  // viz: stretch
    }
    total += end - busyUntil;
    longest = max(longest, end - busyUntil);  // viz: tail
    return {total, longest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, start, end;
    cin >> n >> start >> end;
    vector<pair<int, int>> bookings(n);
    for (auto& [l, r] : bookings) cin >> l >> r;
    auto [total, longest] = freeTime(start, end, bookings);
    cout << total << ' ' << longest << '\n';
    return 0;
}
