#include <bits/stdc++.h>
using namespace std;

// queries[k] = {a, b, len}. Return one pair for every query.
vector<pair<long long, long long>> changedTiles(const vector<int>& colour, const vector<array<int, 3>>& queries) {
    const long long TOP = 100000;
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    vector<uint64_t> weight(TOP + 1);
    for (auto& w : weight) w = rng();
    int n = colour.size();
    vector<long long> one(n + 1, 0), two(n + 1, 0);
    vector<uint64_t> mix(n + 1, 0);
    for (int i = 0; i < n; i++) {
        long long c = colour[i];
        one[i + 1] = one[i] + c;
        two[i + 1] = two[i] + c * c;
        mix[i + 1] = mix[i] + weight[c];
    }
    vector<pair<long long, long long>> answers;
    for (auto& [a, b, len] : queries) {
        int i = a - 1, j = b - 1;
        uint64_t diff = (mix[i + len] - mix[i]) - (mix[j + len] - mix[j]);
        long long d1 = (one[i + len] - one[i]) - (one[j + len] - one[j]);
        long long d2 = (two[i + len] - two[i]) - (two[j + len] - two[j]);
        pair<long long, long long> answer = {-1, -1};
        if (diff == 0) answer = {0, 0};
        if (diff != 0 && d1 != 0 && d2 % d1 == 0) {
            long long total = d2 / d1;
            long long x = (total + d1) / 2, y = (total - d1) / 2;
            if ((total + d1) % 2 == 0 && x >= 1 && x <= TOP && y >= 1 && y <= TOP && diff == weight[x] - weight[y])
                answer = {x, y};
        }
        answers.push_back(answer);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> colour(n);
    for (int& c : colour) cin >> c;
    vector<array<int, 3>> queries(q);
    for (auto& s : queries) cin >> s[0] >> s[1] >> s[2];
    for (auto& [x, y] : changedTiles(colour, queries)) cout << x << ' ' << y << '\n';
    return 0;
}
