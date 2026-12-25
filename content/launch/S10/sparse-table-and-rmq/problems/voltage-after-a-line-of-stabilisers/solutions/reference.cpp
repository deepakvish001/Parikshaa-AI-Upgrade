#include <bits/stdc++.h>
using namespace std;

struct Box {
    int d, lo, hi;
};

Box joinBoxes(const Box& a, const Box& b) {
    return {a.d + b.d, std::clamp(a.lo + b.d, b.lo, b.hi), std::clamp(a.hi + b.d, b.lo, b.hi)};
}

// boxes[i] is {d, lo, hi}; queries[j] is {l, r, v} with l, r 1-based. Return one voltage per query.
vector<int> finalVoltage(const vector<array<int, 3>>& boxes, const vector<array<int, 3>>& queries) {
    int n = boxes.size();
    vector<vector<Box>> table(1);
    for (auto& b : boxes) table[0].push_back({b[0], b[1], b[2]});
    for (int half = 1; 2 * half <= n; half *= 2) {
        const vector<Box>& prev = table.back();
        vector<Box> row;
        for (int i = 0; i + half < (int)prev.size(); i++) row.push_back(joinBoxes(prev[i], prev[i + half]));
        table.push_back(row);
    }
    vector<int> out;
    for (auto [l, r, v] : queries) {
        int at = l - 1, left = r - l + 1;
        while (left > 0) {
            int k = __lg(left);
            const Box& b = table[k][at];
            v = std::clamp(v + b.d, b.lo, b.hi);
            at += 1 << k;
            left -= 1 << k;
        }
        out.push_back(v);  // viz: ans
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> boxes(n), queries(q);
    for (auto& b : boxes) cin >> b[0] >> b[1] >> b[2];
    for (auto& t : queries) cin >> t[0] >> t[1] >> t[2];
    for (int x : finalVoltage(boxes, queries)) cout << x << '\n';
    return 0;
}
