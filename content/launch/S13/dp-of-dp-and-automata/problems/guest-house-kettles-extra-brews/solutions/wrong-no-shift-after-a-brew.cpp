#include <bits/stdc++.h>
using namespace std;

const long long P = 998244353;

// Return the number of lists with exactly d extra brews, modulo P.
long long extraBrews(int k, int c, int n, int d) {
    struct Move { int to, extra; long long times; };
    // state: places h[0] < ... < h[c-1]; a cheapest set has at least i + 1 kinds among the first h[i]
    vector<int> first(c);
    for (int i = 0; i < c; i++) first[i] = i + 1;
    map<vector<int>, int> number;
    number[first] = 0;
    vector<vector<int>> states{first};
    vector<vector<Move>> moves;
    for (size_t s = 0; s < states.size(); s++) {
        vector<int> h = states[s];
        vector<Move> out;
        for (int j = 1; j <= k; j++) {
            vector<int> to = h;
            int i = 0;
            while (i < c - 1 && h[i] < j) i++;
            if (j > h[c - 1]) {
                for (int t = 1; t < c; t++) to[t] = min(k, max(h[t], t + 1) + (t == c - 1));
            } else {
                for (int t = 0; t < i; t++) to[t + 1] = h[t] + 1;
            }
            to[0] = 1;
            auto it = number.find(to);
            if (it == number.end()) {
                it = number.emplace(to, (int)states.size()).first;
                states.push_back(to);
            }
            int extra = (j > c && j <= h[c - 1]) ? 1 : 0;
            if (!out.empty() && out.back().to == it->second && out.back().extra == extra) out.back().times++;
            else out.push_back({it->second, extra, 1});
        }
        moves.push_back(out);  // viz: state
    }
    int count_states = (int)states.size();
    vector<vector<long long>> now(count_states, vector<long long>(d + 1, 0));
    now[0][0] = 1;
    for (int guest = 0; guest < n; guest++) {
        vector<vector<long long>> after(count_states, vector<long long>(d + 1, 0));
        for (int s = 0; s < count_states; s++) {
            for (const Move& m : moves[s]) {
                for (int e = 0; e + m.extra <= d && e <= guest; e++) {
                    after[m.to][e + m.extra] += now[s][e] * m.times;
                }
            }
        }
        for (auto& row : after) for (long long& x : row) x %= P;
        now = after;  // viz: guest
    }
    long long answer = 0;
    for (auto& row : now) answer += row[d];
    return answer % P;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, c, n, d;
    cin >> k >> c >> n >> d;
    cout << extraBrews(k, c, n, d) << '\n';
    return 0;
}
