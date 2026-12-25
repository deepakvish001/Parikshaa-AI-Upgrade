#include <bits/stdc++.h>
using namespace std;

// trips holds {a, b, c, d, s}. Return one minute (or -1) per pair.
vector<int> meetMinutes(int n, const vector<int>& parent, const vector<array<int, 5>>& trips) {
    vector<int> depth(n + 1, 0);
    vector<vector<int>> up(16, vector<int>(n + 1, 1));
    for (int i = 2; i <= n; i++) {
        depth[i] = depth[parent[i]] + 1;
        up[0][i] = parent[i];
    }
    for (int j = 1; j < 16; j++)
        for (int i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
    auto meet = [&](int a, int b) {
        if (depth[a] < depth[b]) swap(a, b);
        for (int j = 0; j < 16; j++)
            if ((depth[a] - depth[b]) >> j & 1) a = up[j][a];
        if (a == b) return a;
        for (int j = 15; j >= 0; j--)
            if (up[j][a] != up[j][b]) { a = up[j][a]; b = up[j][b]; }
        return up[0][a];
    };
    auto dist = [&](int a, int b) { return depth[a] + depth[b] - 2 * depth[meet(a, b)]; };
    auto middle = [&](int a, int b, int c) {
        int best = meet(a, b);
        for (int other : {meet(a, c), meet(b, c)})
            if (depth[other] > depth[best]) best = other;
        return best;
    };
    auto solve = [&](int a, int b, int c, int d, int s) {
        int x = middle(a, b, c), y = middle(a, b, d);
        if (x == y && dist(c, x) + dist(x, d) != dist(c, d)) return -1;
        int first = dist(a, x), last = dist(a, y);
        if (first > last) { swap(x, y); swap(first, last); }
        int span = last - first, cx = dist(c, x), cy = dist(c, y);
        if (cx < cy) return first == s + cx ? first : -1;
        int twice = s + cy + span - first;
        if (twice % 2 || twice < 0 || twice > 2 * span) return -1;
        return first + twice / 2;
    };
    vector<int> answers;
    for (const auto& [a, b, c, d, s] : trips) {
        answers.push_back(solve(a, b, c, d, s));  // viz: pair
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<array<int, 5>> trips(q);
    for (auto& trip : trips)
        for (int& value : trip) cin >> value;
    for (int answer : meetMinutes(n, parent, trips)) cout << answer << '\n';
    return 0;
}
