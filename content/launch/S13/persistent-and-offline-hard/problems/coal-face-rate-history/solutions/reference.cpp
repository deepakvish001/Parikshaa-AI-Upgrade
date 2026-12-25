#include <bits/stdc++.h>
using namespace std;

// commands[i - 1] = {l, r, v} of hour i, questions holds {l, r, a, b}. Return the answers.
vector<long long> coalDug(int n, const vector<array<int, 3>>& commands, const vector<array<int, 4>>& questions) {
    int t = commands.size(), q = questions.size();
    vector<vector<pair<int, int>>> due(t + 1);
    for (int j = 0; j < q; j++) {
        due[questions[j][3]].push_back({j, 1});
        due[questions[j][2] - 1].push_back({j, -1});
    }
    vector<long long> answer(q, 0);
    // coal of section x up to hour T is A[x] * T + C[x]; four Fenwick trees keep the range sums of A and C
    vector<array<long long, 4>> tree(n + 2, array<long long, 4>{0, 0, 0, 0});
    auto add = [&](int x, long long d, int hour) {
        long long e = -d * (hour - 1), dx = d * x, ex = e * x;
        for (; x <= n; x += x & -x) {
            tree[x][0] += d;
            tree[x][1] += dx;
            tree[x][2] += e;
            tree[x][3] += ex;
        }
    };
    auto upTo = [&](int p, int hour) {
        long long s1 = 0, s2 = 0;
        for (int x = p; x > 0; x &= x - 1) {
            s1 += tree[x][0] * hour + tree[x][2];
            s2 += tree[x][1] * hour + tree[x][3];
        }
        return s1 * (p + 1) - s2;
    };
    map<int, int> rate;  // first section of a piece -> the rate of the piece
    rate[1] = 0;
    rate[n + 1] = 0;
    auto cut = [&](int p) {
        auto it = rate.lower_bound(p);
        if (it->first != p) rate.insert(it, {p, prev(it)->second});
    };
    for (int hour = 1; hour <= t; hour++) {
        int l = commands[hour - 1][0], r = commands[hour - 1][1], v = commands[hour - 1][2];
        cut(l);
        cut(r + 1);
        auto it = rate.find(l);
        while (it->first <= r) {
            int s = it->first, change = v - it->second;  // viz: piece
            it = rate.erase(it);
            if (change != 0) {
                add(s, change, hour);
                add(it->first, -change, hour);
            }
        }
        rate[l] = v;
        for (auto& [j, sign] : due[hour]) {
            answer[j] += sign * (upTo(questions[j][1], hour) - upTo(questions[j][0] - 1, hour));
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t, q;
    cin >> n >> t >> q;
    vector<array<int, 3>> commands(t);
    for (auto& c : commands) cin >> c[0] >> c[1] >> c[2];
    vector<array<int, 4>> questions(q);
    for (auto& x : questions) cin >> x[0] >> x[1] >> x[2] >> x[3];
    for (long long a : coalDug(n, commands, questions)) cout << a << '\n';
    return 0;
}
