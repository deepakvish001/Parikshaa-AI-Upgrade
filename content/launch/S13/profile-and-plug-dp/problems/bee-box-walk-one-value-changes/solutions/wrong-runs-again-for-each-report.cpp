#include <bits/stdc++.h>
using namespace std;

const long long NONE = -1000000000000000000LL;

// The place of the other end of the piece; ends are 1 (opens), 2 (closes), 3 (the other end is final).
int partnerOf(int state, int p) {
    int step = (state >> (2 * p) & 3) == 1 ? 1 : -1, depth = 0;
    while (true) {
        int d = state >> (2 * p) & 3;
        if (d == 1) depth++;
        if (d == 2) depth--;
        if (depth == 0) return p;
        p += step;
    }
}

// The state after skipping the box (-1: not allowed); fills use with the states after using it.
int movesOf(int state, int j, int c, vector<int>& use) {
    int done = 1 << (2 * c + 2);
    use.clear();
    if (state == done) return done;
    int down = 2 * j, right = 2 * j + 2, finals = 0;
    int left = state >> down & 3, up = state >> right & 3, rest = state & ~(15 << down);
    for (int p = 0; p <= c; p++) finals += (state >> (2 * p) & 3) == 3;
    bool wide = j < c - 1;
    if (left == 0 && up == 0) {
        if (wide) use.push_back(state | 1 << down | 2 << right);
        if (finals < 2) {
            use.push_back(state | 3 << down);
            if (wide) use.push_back(state | 3 << right);
        }
        if (state == 0) use.push_back(done);
        return state;
    }
    if (left == 0 || up == 0) {
        int end = left + up;
        use.push_back(rest | end << down);
        if (wide) use.push_back(rest | end << right);
        if (end == 3) {
            if (rest == 0) use.push_back(done);
        } else if (finals < 2) {
            use.push_back(rest | 3 << (2 * partnerOf(state, left ? j : j + 1)));
        }
    } else if (left == 3 && up == 3) {
        if (rest == 0) use.push_back(done);
    } else if (left == 3) {
        use.push_back(rest | 3 << (2 * partnerOf(state, j + 1)));
    } else if (up == 3) {
        use.push_back(rest | 3 << (2 * partnerOf(state, j)));
    } else if (left == 1 && up == 1) {
        use.push_back(rest ^ 3 << (2 * partnerOf(state, j + 1)));
    } else if (left == 2 && up == 2) {
        use.push_back(rest ^ 3 << (2 * partnerOf(state, j)));
    } else if (left == 2 && up == 1) {
        use.push_back(rest);
    }
    return -1;
}

// reports[t] = {a, b, x}. Return the answers in the same order.
vector<long long> bestWalks(int r, int c, const vector<vector<int>>& honey, const vector<array<int, 3>>& reports) {
    int done = 1 << (2 * c + 2);
    // number the states that can be reached at each column, and write down all moves between them
    vector<vector<int>> number(c, vector<int>(done + 1, -1));
    vector<int> states(c, 0);
    vector<vector<pair<int, int>>> skips(c), uses(c);
    vector<pair<int, int>> todo = {{0, 0}};
    number[0][0] = states[0]++;
    vector<int> use;
    while (!todo.empty()) {
        auto [j, state] = todo.back();
        todo.pop_back();
        int after = (j + 1) % c, from = number[j][state];
        auto add = [&, j = j](int s, vector<vector<pair<int, int>>>& into) {
            if (after == 0 && s != done) s <<= 2;
            if (number[after][s] < 0) {
                number[after][s] = states[after]++;
                todo.push_back({after, s});
            }
            into[j].push_back({from, number[after][s]});
        };
        int skip = movesOf(state, j, c, use);
        if (skip >= 0) add(skip, skips);
        for (int s : use) add(s, uses);
    }

    int n = r * c;
    vector<vector<long long>> front(n + 1);
    front[0].assign(states[0], NONE);
    front[0][0] = 0;
    for (int t = 0; t < n; t++) {
        int j = t % c;
        const vector<long long>& now = front[t];
        vector<long long> fresh(states[(j + 1) % c], NONE);
        for (auto [a, b] : skips[j]) fresh[b] = max(fresh[b], now[a]);
        for (auto [a, b] : uses[j]) fresh[b] = max(fresh[b], now[a] + honey[t / c][j]);
        front[t + 1] = fresh;  // viz: box
    }

    vector<long long> back(states[0], NONE), through(n, NONE), avoid(n, NONE);
    back[number[0][done]] = 0;
    for (int t = n - 1; t >= 0; t--) {
        int j = t % c;
        const vector<long long>& now = front[t];
        vector<long long> old(states[j], NONE);
        for (auto [a, b] : skips[j]) {
            avoid[t] = max(avoid[t], now[a] + back[b]);
            old[a] = max(old[a], back[b]);
        }
        for (auto [a, b] : uses[j]) {
            through[t] = max(through[t], now[a] + back[b]);
            old[a] = max(old[a], back[b] + honey[t / c][j]);
        }
        back.swap(old);
    }
    vector<long long> answers;
    for (const auto& report : reports) {
        int t = report[0] * c + report[1];
        vector<long long> now(states[0], NONE);
        now[0] = 0;
        for (int u = 0; u < n; u++) {
            int j = u % c;
            long long value = u == t ? report[2] : honey[u / c][j];
            vector<long long> fresh(states[(j + 1) % c], NONE);
            for (auto [a, b] : skips[j]) fresh[b] = max(fresh[b], now[a]);
            for (auto [a, b] : uses[j]) fresh[b] = max(fresh[b], now[a] + value);
            now.swap(fresh);
        }
        answers.push_back(now[number[0][done]]);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, q;
    cin >> r >> c >> q;
    vector<vector<int>> honey(r, vector<int>(c));
    for (auto& row : honey)
        for (int& x : row) cin >> x;
    vector<array<int, 3>> reports(q);
    for (auto& report : reports) cin >> report[0] >> report[1] >> report[2];
    for (long long x : bestWalks(r, c, honey, reports)) cout << x << '\n';
    return 0;
}
