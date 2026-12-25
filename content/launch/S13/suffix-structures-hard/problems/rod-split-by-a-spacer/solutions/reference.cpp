#include <bits/stdc++.h>
using namespace std;

struct Sam {
    // State 0 is the empty pattern. The ends of state v get the places start[v] .. start[v] + weight[v] - 1
    // in one common order; place[i] is the place of the prefix that ends at bead i.
    vector<array<int, 28>> nxt;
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

// place[i]: position of the prefix ending at atom i when equal endings stand together.
// gap[p]: length of the common ending of the prefixes at positions p - 1 and p.
void suffixOrder(const string& text, vector<int>& place, vector<int>& gap) {
    Sam a(text);
    gap.assign(text.size(), 0);
    for (int v = 1; v < (int)a.len.size(); v++)
        if (a.start[v] != a.start[a.link[v]]) gap[a.start[v]] = a.len[a.link[v]];
    place = a.place;
}

struct Job {
    int lo, hi, cut;
};

// Return the largest |X| + |Y|.
int longestRod(const string& s, const string& t, int g) {
    int n = s.size(), m = t.size(), total = n + m + 2;
    string turned = s + "{" + t + "|";
    reverse(turned.begin(), turned.end());
    vector<int> place, gap, place2, gap2;
    suffixOrder("|" + s + "{" + t, place, gap);
    suffixOrder(turned, place2, gap2);
    vector<char> first(total, 0);   // does this position of the second order belong to s?
    vector<int> at(total, -1);      // the second position of the point at each first position
    vector<int> points, depth;      // depth[p]: common ending of points p - 1 and p
    for (int i = 0; i <= n; i++) first[at[place[i]] = place2[total - 1 - i]] = 1;
    for (int j = 0; j <= m - g; j++) at[place[n + 1 + j]] = place2[m - g - j];
    for (int p = 0, low = total; p < total; p++) {
        low = min(low, gap[p]);
        if (at[p] < 0) continue;
        points.push_back(at[p]);
        depth.push_back(low);
        low = total;
    }
    vector<vector<int>> table = {gap2};  // range minimum over the second order
    for (int w = 1; 2 * w <= total; w *= 2) {
        const vector<int>& old = table.back();
        vector<int> row(total - 2 * w + 1);
        for (int i = 0; i < (int)row.size(); i++) row[i] = min(old[i], old[i + w]);
        table.push_back(row);
    }
    int size = points.size();
    vector<int> left(size, 0), right(size, 0), stack;  // tree of the cuts, the smallest depth on top
    for (int p = 1; p < size; p++) {
        while (!stack.empty() && depth[stack.back()] > depth[p]) left[p] = stack.back(), stack.pop_back();
        if (!stack.empty()) right[stack.back()] = p;
        stack.push_back(p);
    }
    vector<int> before(total, -1), after(total, -1), common(total, 0);
    int best = 0;
    vector<Job> jobs = {{0, size, stack[0]}};
    while (!jobs.empty()) {
        auto [lo, hi, p] = jobs.back();
        jobs.pop_back();
        vector<int> list(points.begin() + lo, points.begin() + hi);
        sort(list.begin(), list.end());
        int last = -1;
        for (int b : list) {
            before[b] = last;
            if (last >= 0) {
                after[last] = b;
                int k = 31 - __builtin_clz(b - last);
                common[b] = min(table[k][last + 1], table[k][b + 1 - (1 << k)]);
            }
            last = b;
        }
        after[last] = -1;
        while (p) {
            int x = lo, y = p, inner = left[p], outer = right[p], d = depth[p];
            if (p - lo <= hi - p) lo = p;
            else x = p, y = hi, swap(inner, outer), hi = p;
            for (int i = x; i < y; i++) {
                int r = points[i], a = before[r], b = after[r];
                if (a >= 0) {
                    after[a] = b;
                    if (first[a] != first[r]) best = max(best, d + common[r]);
                }
                if (b >= 0) {
                    before[b] = a;
                    if (first[b] != first[r]) best = max(best, d + common[b]);
                    common[b] = min(common[b], common[r]);
                }
            }
            if (inner) jobs.push_back({x, y, inner});
            p = outer;  // viz: cut
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    int g;
    cin >> s >> t >> g;
    cout << longestRod(s, t, g) << '\n';
    return 0;
}
