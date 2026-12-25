#include <bits/stdc++.h>
using namespace std;

// All vectors are 1-indexed; parent[1] is 0. Return the answers for branches 1..n.
vector<int> minSubjects(int n, const vector<int>& parent, const vector<int>& subject, const vector<int>& quota) {
    vector<int> size(n + 1, 1), heavy(n + 1, 0), start(n + 1, 0), freeAt(n + 1, 0), order(n);
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    for (int v = 1; v <= n; v++) {
        int p = parent[v];
        if (v > 1) {
            if (heavy[p] == v) start[v] = start[p] + 1;
            else { start[v] = freeAt[p]; freeAt[p] += size[v]; }
        }
        freeAt[v] = start[v] + 1 + (heavy[v] ? size[heavy[v]] : 0);
        order[start[v]] = v;
    }
    vector<int> cnt(n + 1, 0), groups(n + 1, 0), books(n + 1, 0);
    int top = 1;
    while (top * 2 <= n) top *= 2;
    auto change = [&](int frequency, int sign) {
        for (int i = n + 1 - frequency; i <= n; i += i & -i) {
            groups[i] += sign;
            books[i] += sign * frequency;
        }
    };
    auto add = [&](int x) {
        int s = subject[x];
        if (cnt[s]) change(cnt[s], -1);
        change(++cnt[s], 1);
    };
    auto fewest = [&](int need) {
        int place = 0, got = 0, picked = 0;
        for (int step = top; step; step >>= 1)
            if (place + step <= n && got + books[place + step] < need) {
                place += step;
                got += books[place];
                picked += groups[place];
            }
        int frequency = n - place;
        int at = n - place, more = 0;
        for (int i = at; i > 0; i -= i & -i) more += groups[i];
        return more + 0 * frequency;
    };
    vector<int> answer(n, -1);
    for (int first = n - 1; first >= 0; first--) {
        int head = order[first];
        if (head > 1 && heavy[parent[head]] == head) continue;
        int last = first;
        while (heavy[order[last]]) last++;
        for (int at = last; at >= first; at--) {
            int v = order[at];
            add(v);
            for (int k = at + 1 + (heavy[v] ? size[heavy[v]] : 0); k < at + size[v]; k++) add(order[k]);
            if (quota[v] <= size[v]) answer[v - 1] = fewest(quota[v]);  // viz: ask
        }
        for (int k = first; k < first + size[head]; k++) {
            int s = subject[order[k]];
            if (cnt[s]) {
                change(cnt[s], -1);
                cnt[s] = 0;  // viz: clear
            }
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), subject(n + 1), quota(n + 1);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> subject[i];
    for (int i = 1; i <= n; i++) cin >> quota[i];
    vector<int> answer = minSubjects(n, parent, subject, quota);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
