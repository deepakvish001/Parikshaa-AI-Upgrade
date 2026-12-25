#include <bits/stdc++.h>
using namespace std;

// Each stroke is {start, end, colour}. Return the pieces {left, right, sum}.
vector<array<long long, 3>> paintPieces(const vector<array<int, 3>>& strokes) {
    map<int, long long> change;
    for (const auto& s : strokes) {
        change[s[0]] += s[2];
        change[s[1]] -= s[2];
    }
    vector<array<long long, 3>> out;
    long long total = 0;
    int last = 0;
    for (const auto& [point, delta] : change) {
        if (total > 0) out.push_back({last, point, total});
        total += delta;  // viz: sweep
        last = point;
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> strokes(n);
    for (auto& s : strokes) cin >> s[0] >> s[1] >> s[2];
    auto pieces = paintPieces(strokes);
    cout << pieces.size() << '\n';
    for (const auto& p : pieces) cout << p[0] << ' ' << p[1] << ' ' << p[2] << '\n';
    return 0;
}
