#include <bits/stdc++.h>
using namespace std;

struct Node {
    long long sum, pre, suf, best;
};

// t[i] and k[i] describe change i. Return the q answers.
vector<long long> longestWaits(int q, const vector<long long>& t, const vector<long long>& k) {
    vector<long long> minutes(t);
    sort(minutes.begin(), minutes.end());
    minutes.erase(unique(minutes.begin(), minutes.end()), minutes.end());
    int used = minutes.size(), half = 1;
    while (half < used) half *= 2;
    vector<long long> gap(half, 0), arrivals(half, 0);
    vector<Node> tree(2 * half, Node{0, 0, 0, 0});
    long long last = 0;
    for (int i = 0; i < used; i++) {
        gap[i] = minutes[i] - last - 1;
        last = minutes[i];
        tree[half + i].sum = -1 - gap[i];
    }
    for (int v = half - 1; v > 0; v--) tree[v].sum = tree[2 * v].sum + tree[2 * v + 1].sum;
    vector<long long> answers;
    for (int step = 0; step < q; step++) {
        int i = lower_bound(minutes.begin(), minutes.end(), t[step]) - minutes.begin();
        arrivals[i] += k[step];
        long long own = arrivals[i] - 1;
        tree[half + i] = Node{own - gap[i], max(0LL, own - gap[i]), max(0LL, own), max(0LL, own)};
        for (int v = (half + i) / 2; v > 0; v /= 2) {
            const Node &a = tree[2 * v], &b = tree[2 * v + 1];
            tree[v] = Node{a.sum + b.sum, max(a.pre, a.sum + b.pre), max(b.suf, b.sum + a.suf),
                           max({a.best, b.best, a.suf + b.pre})};
        }
        answers.push_back((int)tree[1].best);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<long long> t(q), k(q);
    for (int i = 0; i < q; i++) cin >> t[i] >> k[i];
    for (long long x : longestWaits(q, t, k)) cout << x << '\n';
    return 0;
}
