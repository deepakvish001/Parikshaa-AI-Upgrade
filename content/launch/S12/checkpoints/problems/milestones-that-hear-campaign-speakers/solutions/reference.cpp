#include <bits/stdc++.h>
using namespace std;

// speakers holds {x, y, r}. Return the number of milestones 0..length that hear one.
long long heardPosts(long long length, const vector<array<long long, 3>>& speakers) {
    vector<pair<long long, long long>> spans;
    for (const auto& s : speakers) {
        long long room = s[2] * s[2] - s[1] * s[1];
        if (room < 0) continue;
        long long half = (long long)sqrt((double)room);
        while (half * half > room) half--;
        while ((half + 1) * (half + 1) <= room) half++;
        long long low = max(0LL, s[0] - half), high = min(length, s[0] + half);
        if (low <= high) spans.push_back({low, high});
    }
    sort(spans.begin(), spans.end());
    long long total = 0, done = -1;
    for (auto [low, high] : spans) {
        if (high > done) {
            total += high - max(low - 1, done);  // viz: add
            done = high;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long length;
    cin >> n >> length;
    vector<array<long long, 3>> speakers(n);
    for (auto& s : speakers) cin >> s[0] >> s[1] >> s[2];
    cout << heardPosts(length, speakers) << '\n';
    return 0;
}
