#include <bits/stdc++.h>
using namespace std;

const int T = 100000;
const int B = 300;

// events[i] is {1, p, s, d}, {2, j, 0, 0} or {3, t, 0, 0}. Return the answers of type 3.
vector<int> goldCounts(const vector<array<int, 4>>& events) {
    vector<int> table(B * (B + 1) / 2 + 1, 0), step(T + 1, 0), block(T / 512 + 1, 0), out;
    vector<array<int, 3>> stands;
    auto change = [&](int p, int s, int d, int by) {
        if (p <= B) {
            int first = p * (p - 1) / 2;
            for (int c = s; c < s + d; c++) table[first + c] += by;
            return;
        }
        for (int start = s; start <= T; start += p) {
            step[start] += by;
            block[start >> 9] += by;
            int end = start + d;
            if (end <= T) {
                step[end] -= by;
                block[end >> 9] -= by;
            }
        }
    };
    for (const auto& ev : events) {
        if (ev[0] == 1) {
            stands.push_back({ev[1], ev[2], ev[3]});
            change(ev[1], ev[2], ev[3], 1);
        } else if (ev[0] == 2) {
            auto st = stands[ev[1] - 1];
            if (st[0] <= B) change(st[0], st[1], st[2], -1);
        } else {
            int t = ev[1], gold = 0;
            for (int i = 0; i < (t >> 9); i++) gold += block[i];
            for (int i = t >> 9 << 9; i <= t; i++) gold += step[i];
            for (int p = 1; p <= B; p++) gold += table[p * (p - 1) / 2 + t % p];
            out.push_back(gold);  // viz: ask
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int e;
    cin >> e;
    vector<array<int, 4>> events(e, {0, 0, 0, 0});
    for (auto& ev : events) {
        cin >> ev[0] >> ev[1];
        if (ev[0] == 1) cin >> ev[2] >> ev[3];
    }
    for (int v : goldCounts(events)) cout << v << '\n';
    return 0;
}
