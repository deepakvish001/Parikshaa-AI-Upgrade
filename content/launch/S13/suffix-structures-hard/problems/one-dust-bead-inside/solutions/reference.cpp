#include <bits/stdc++.h>
using namespace std;

struct Sam {
    // State 0 is the empty pattern. The ends of state v get the places start[v] .. start[v] + weight[v] - 1
    // in one common order; place[i] is the place of the prefix that ends at bead i.
    vector<array<int, 26>> nxt;
    vector<int> len, link, weight, start, place;
    int add(int length, int up) {
        nxt.push_back({});
        len.push_back(length);
        link.push_back(up);
        return (int)len.size() - 1;
    }
    explicit Sam(const string& s) {
        int n = s.size(), last = add(0, -1);
        nxt.reserve(2 * n + 2);
        vector<int> ends;
        for (char ch : s) {
            int c = ch - 'a', cur = add(len[last] + 1, 0), p = last;
            while (p >= 0 && !nxt[p][c]) nxt[p][c] = cur, p = link[p];
            if (p >= 0) {
                int q = nxt[p][c];
                if (len[q] == len[p] + 1) {
                    link[cur] = q;
                } else {
                    int clone = add(len[p] + 1, link[q]);
                    nxt[clone] = nxt[q];
                    while (p >= 0 && nxt[p][c] == q) nxt[p][c] = clone, p = link[p];
                    link[q] = link[cur] = clone;
                }
            }
            ends.push_back(cur);
            last = cur;
        }
        int m = len.size();
        vector<int> from(n + 2, 0), order(m);
        for (int l : len) from[l + 1]++;
        for (int i = 1; i <= n + 1; i++) from[i] += from[i - 1];
        for (int v = 0; v < m; v++) order[from[len[v]]++] = v;
        weight.assign(m, 0);
        start.assign(m, 0);
        for (int v : ends) weight[v] = 1;
        vector<int> unused = weight;
        for (int i = m - 1; i > 0; i--) weight[link[order[i]]] += weight[order[i]];
        for (int i = 1; i < m; i++) {
            int v = order[i], up = link[v];
            start[v] = unused[up];
            unused[up] += weight[v];
            unused[v] += start[v];
        }
        for (int v : ends) place.push_back(start[v]);
    }
};

struct Event {
    int lo, hi, design, sign;
};

// Move over the first order and count the points of the second order in lo .. hi - 1 for every event.
void sweep(const vector<int>& points, const vector<vector<Event>>& events, vector<int>& answer) {
    int n = points.size();
    vector<int> tree(n + 1, 0);
    for (int x = 0; x <= n; x++) {
        for (const Event& e : events[x]) {
            int inside = 0;
            for (int i = e.hi; i; i &= i - 1) inside += tree[i];
            for (int i = e.lo; i; i &= i - 1) inside -= tree[i];
            answer[e.design] += e.sign * inside;
        }
        if (x < n && points[x] >= 0)
            for (int i = points[x] + 1; i <= n; i += i & -i) tree[i]++;
    }
}

// Return the number of places with a dusty copy for each design.
vector<int> dustPlaces(const string& s, const vector<string>& designs) {
    int n = s.size();
    Sam a(s), b(string(s.rbegin(), s.rend()));
    // Point e: a prefix ends before bead e, and a suffix starts at bead e (touch) or at bead e + 1 (gap).
    vector<int> touch(n, -1), gap(n, -1), answer(designs.size(), 0);
    for (int e = 1; e < n; e++) {
        touch[a.place[e - 1]] = b.place[n - 1 - e];
        if (e + 1 < n) gap[a.place[e - 1]] = b.place[n - 2 - e];
    }
    vector<vector<Event>> one(n + 1), two(n + 1);
    for (int k = 0; k < (int)designs.size(); k++) {
        const string& p = designs[k];
        int many = p.size();
        vector<int> front(many + 1, 0), back(many + 1, 0);  // states of the prefixes and of the suffixes of p
        for (int j = 1; j <= many && (front[j] = a.nxt[front[j - 1]][p[j - 1] - 'a']); j++) {}
        for (int j = 1; j <= many && (back[j] = b.nxt[back[j - 1]][p[many - j] - 'a']); j++) {}
        for (int j = 1; j < many; j++) {
            int u = front[j], w = back[many - j];
            if (!u || !w) continue;
            int lo = b.start[w], hi = lo + b.weight[w];
            one[a.start[u]].push_back({lo, hi, k, -1});  // viz: split
            one[a.start[u] + a.weight[u]].push_back({lo, hi, k, 1});
            u = front[j + 1];
            if (j + 1 < many && u) {
                two[a.start[u]].push_back({lo, hi, k, 1});
                two[a.start[u] + a.weight[u]].push_back({lo, hi, k, -1});
            }
        }
    }
    sweep(gap, one, answer);
    sweep(touch, two, answer);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    vector<string> designs(q);
    for (string& p : designs) cin >> p;
    for (int x : dustPlaces(s, designs)) cout << x << '\n';
    return 0;
}
