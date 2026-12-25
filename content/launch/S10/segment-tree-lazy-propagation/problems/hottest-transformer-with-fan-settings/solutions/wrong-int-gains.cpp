#include <bits/stdc++.h>
using namespace std;

const long long LOW = -(1LL << 60);

struct Move {
    int to[3] = {0, 1, 2};
    long long add[3] = {0, 0, 0};
};

struct Transformers {
    vector<array<long long, 3>> best;
    vector<Move> tag;
    vector<char> waiting;

    Transformers(int n, const vector<int>& temp, const vector<int>& fan) : best(4 * n), tag(4 * n), waiting(4 * n, 0) {
        build(1, 1, n, temp, fan);
    }
    void pull(int node) {
        for (int k = 0; k < 3; k++) best[node][k] = std::max(best[2 * node][k], best[2 * node + 1][k]);
    }
    void build(int node, int lo, int hi, const vector<int>& temp, const vector<int>& fan) {
        if (lo == hi) {
            best[node] = {LOW, LOW, LOW};
            best[node][fan[lo - 1]] = temp[lo - 1];
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid, temp, fan);
        build(2 * node + 1, mid + 1, hi, temp, fan);
        pull(node);
    }
    void apply(int node, const Move& move) {
        array<long long, 3> now = {LOW, LOW, LOW};
        for (int k = 0; k < 3; k++) now[move.to[k]] = std::max(now[move.to[k]], best[node][k] + move.add[k]);
        best[node] = now;
        Move& first = tag[node];
        for (int k = 0; k < 3; k++) {
            first.add[k] += move.add[first.to[k]];
            first.to[k] = move.to[first.to[k]];
        }
        waiting[node] = 1;
    }
    void push(int node) {
        if (waiting[node]) {
            apply(2 * node, tag[node]);
            apply(2 * node + 1, tag[node]);
            tag[node] = Move();
            waiting[node] = 0;
        }
    }
    void update(int node, int lo, int hi, int l, int r, const Move& move) {
        if (l <= lo && hi <= r) {
            apply(node, move);
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * node, lo, mid, l, r, move);
        if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, move);
        pull(node);
    }
    long long ask(int node, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return std::max({best[node][0], best[node][1], best[node][2]});
        push(node);
        int mid = (lo + hi) / 2;
        long long got = LOW;
        if (l <= mid) got = ask(2 * node, lo, mid, l, r);
        if (r > mid) got = std::max(got, ask(2 * node + 1, mid + 1, hi, l, r));
        return got;
    }
};
// ops[i] is {type, l, r, x}. Return the answers of the type 3 operations.
vector<long long> hottest(int n, const vector<int>& rate, const vector<int>& temp, const vector<int>& fan,
                          const vector<array<int, 4>>& ops) {
    Transformers tree(n, temp, fan);
    vector<long long> answers;
    for (const auto& op : ops) {
        for (auto& node : tree.best)
            for (auto& v : node)
                if (v > LOW / 2) v = (int)v;
        if (op[0] == 3) {
            answers.push_back(tree.ask(1, 1, n, op[1], op[2]));  // viz: ask
            continue;
        }
        Move move;
        for (int k = 0; k < 3; k++) {
            if (op[0] == 1) move.add[k] = rate[k] * op[3];
            else move.to[k] = op[3];
        }
        tree.update(1, 1, n, op[1], op[2], move);  // viz: cover
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> rate(3), temp(n), fan(n);
    for (int& x : rate) cin >> x;
    for (int& x : temp) cin >> x;
    for (int& x : fan) cin >> x;
    vector<array<int, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
        if (op[0] != 3) cin >> op[3];
    }
    for (long long x : hottest(n, rate, temp, fan, ops)) cout << x << '\n';
    return 0;
}
