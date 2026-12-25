#include <bits/stdc++.h>
using namespace std;

// a[i] is the profit of hour i (0-indexed). Runs last l..r hours; rest g after a run of at most m hours, else h.
long long bestDig(int n, int l, int m, int r, int g, int h, const vector<int>& a) {
    const long long LOW = -1000000000000000000LL;
    vector<long long> p(n + 1, 0), freeAt(n + 1, 0), shortEnd(n + 1, LOW), longEnd(n + 1, LOW);
    for (int i = 1; i <= n; i++) p[i] = p[i - 1] + a[i - 1];
    deque<pair<int, long long>> near, far;
    long long answer = 0;
    for (int e = 1; e <= n; e++) {
        if (e > 1) {
            long long best = freeAt[e - 1];
            if (e - 1 - g >= 1) best = max(best, shortEnd[e - 1 - g]);
            if (e - 1 - h >= 1) best = max(best, longEnd[max(1, e - 1 - g)]);
            freeAt[e] = best;
        }
        int s = e - l + 1;
        if (s >= 1) {
            long long key = freeAt[s] - p[s - 1];
            while (!near.empty() && near.back().second <= key) near.pop_back();
            near.push_back({s, key});
        }
        while (!near.empty() && near.front().first < e - m + 1) near.pop_front();
        s = e - m;
        if (s >= 1) {
            long long key = freeAt[s] - p[s - 1];
            while (!far.empty() && far.back().second <= key) far.pop_back();
            far.push_back({s, key});
        }
        while (!far.empty() && far.front().first < e - r + 1) far.pop_front();
        if (!near.empty()) shortEnd[e] = p[e] + near.front().second;
        if (!far.empty()) longEnd[e] = p[e] + far.front().second;
        answer = max({answer, shortEnd[e], longEnd[e]});  // viz: hour
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, l, m, r, g, h;
    cin >> n >> l >> m >> r >> g >> h;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bestDig(n, l, m, r, g, h, a) << '\n';
    return 0;
}
