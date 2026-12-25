#include <bits/stdc++.h>
using namespace std;

struct Tag {
    long long total = 0, high = 0;
    bool wiped = false;
};

struct Boards {
    int size = 1;
    vector<long long> cur, best;
    vector<Tag> tag;

    explicit Boards(const vector<long long>& score) {
        while (size < (int)score.size()) size *= 2;
        cur.assign(2 * size, -1000000000000000000LL);
        for (size_t i = 0; i < score.size(); i++) cur[size + i] = score[i];
        for (int x = size - 1; x > 0; x--) cur[x] = max(cur[2 * x], cur[2 * x + 1]);
        best = cur;
        tag.assign(2 * size, Tag());
    }
    void apply(int x, const Tag& t) {
        if (t.wiped) {
            best[x] = cur[x] + t.high;
            tag[x].high = max(tag[x].high, tag[x].total + t.high);
            tag[x].wiped = true;
        } else {
            best[x] = max(best[x], cur[x] + t.high);
            tag[x].high = max(tag[x].high, tag[x].total + t.high);
        }
        cur[x] += t.total;
        tag[x].total += t.total;
    }
    void push(int x) {
        apply(2 * x, tag[x]);
        apply(2 * x + 1, tag[x]);
        tag[x] = Tag();
    }
    void update(int x, int lo, int hi, int l, int r, const Tag& t) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            apply(x, t);
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        update(2 * x, lo, mid, l, r, t);
        update(2 * x + 1, mid + 1, hi, l, r, t);
        cur[x] = max(cur[2 * x], cur[2 * x + 1]);
        best[x] = max(best[2 * x], best[2 * x + 1]);
    }
    long long ask(int x, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return LLONG_MIN;
        if (l <= lo && hi <= r) return best[x];
        push(x);
        int mid = (lo + hi) / 2;
        return max(ask(2 * x, lo, mid, l, r), ask(2 * x + 1, mid + 1, hi, l, r));
    }
};

// Each event is {1, l, r, v}, {2, l, r} or {3, l, r}. Return the answers in order.
vector<long long> jamRecords(int n, const vector<long long>& score, const vector<vector<int>>& events) {
    (void)n;
    Boards tree(score);
    vector<long long> out;
    for (const auto& event : events) {
        int kind = event[0], l = event[1], r = event[2];  // viz: event
        if (kind == 3) {
            out.push_back(tree.ask(1, 1, tree.size, l, r));
            continue;
        }
        Tag t;
        if (kind == 1) t.total = event[3], t.high = max(0, event[3]);
        else t.wiped = true;
        tree.update(1, 1, tree.size, l, r, t);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, q;
    cin >> n >> k >> q;
    vector<long long> score(n);
    for (int i = 0; i < n; i++) {
        if (i < k) cin >> score[i];
        else score[i] = score[i - k];
    }
    vector<vector<int>> events(q);
    for (auto& e : events) {
        int kind;
        cin >> kind;
        e.assign(kind == 1 ? 4 : 3, kind);
        for (size_t i = 1; i < e.size(); i++) cin >> e[i];
    }
    for (long long a : jamRecords(n, score, events)) cout << a << '\n';
    return 0;
}
