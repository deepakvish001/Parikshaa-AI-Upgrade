#include <bits/stdc++.h>
using namespace std;

struct File { int a, b, w, lo, hi; };
// entries[i] = {kind, x, y, z}; unused places are 0. Return {urgency, count} for each question.
vector<pair<int, int>> urgentFiles(const vector<array<int, 4>>& entries) {
    vector<File> files;
    vector<pair<int, int>> asks;
    {
        vector<char> out;
        vector<pair<int, int>> slow;
        for (const auto& e : entries) {
            if (e[0] == 1) files.push_back({e[1], e[2], e[3], 0, 0}), out.push_back(0);
            else if (e[0] == 2) out[e[1] - 1] = 1;
            else {
                int u = 0, c = 0;
                for (size_t j = 0; j < files.size(); j++) {
                    if (!out[j] && files[j].a <= e[1] && files[j].b >= e[2]) {
                        if (files[j].w > u) u = files[j].w, c = 1;
                        else if (files[j].w == u) c++;
                    }
                }
                slow.push_back({u, c});
            }
        }
        return slow;
    }
    for (const auto& e : entries) {
        if (e[0] == 1) files.push_back({e[1], e[2], e[3], (int)asks.size(), -1});  // viz: put
        else if (e[0] == 2) files[e[1] - 1].hi = asks.size();  // viz: take
        else asks.push_back({e[1], e[2]});  // viz: ask
    }
    int m = asks.size(), size = 1;
    while (size < m) size *= 2;
    vector<vector<File>> atFiles(2 * size);
    vector<vector<int>> atAsks(2 * size);
    sort(files.begin(), files.end(), [](const File& x, const File& y) { return x.a < y.a; });
    for (const File& f : files) {
        int left = f.lo + size, right = (f.hi < 0 ? m : f.hi) + size;
        for (; left < right; left >>= 1, right >>= 1) {
            if (left & 1) atFiles[left++].push_back(f);
            if (right & 1) atFiles[--right].push_back(f);
        }
    }
    vector<int> order(m);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int i, int j) { return asks[i].first < asks[j].first; });
    for (int i : order)
        for (int node = i + size; node; node >>= 1)
            if (!atFiles[node].empty()) atAsks[node].push_back(i);
    vector<pair<int, int>> answer(m, {0, 0});
    const int top = 100001;
    vector<int> high(top, 0), times(top, 0), touched;
    for (int node = 1; node < 2 * size; node++) {
        if (atAsks[node].empty()) continue;
        const vector<File>& group = atFiles[node];
        size_t p = 0;
        touched.clear();
        for (int i : atAsks[node]) {
            while (p < group.size() && group[p].a <= asks[i].first) {
                int w = group[p].w;
                for (int x = top - group[p].b; x < top; x += x & -x) {
                    if (w > high[x]) {
                        high[x] = w;
                        times[x] = 1;
                        touched.push_back(x);
                    } else if (w == high[x]) times[x]++;
                }
                p++;
            }
            int u = answer[i].first, c = answer[i].second;
            for (int x = top - asks[i].second; x; x &= x - 1) {
                if (high[x] > u) u = high[x], c = times[x];
                else if (high[x] == u) c += times[x];
            }
            answer[i] = {u, c};
        }
        for (int x : touched) high[x] = times[x] = 0;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<array<int, 4>> entries(q, {0, 0, 0, 0});
    for (auto& e : entries) {
        cin >> e[0];
        int need = e[0] == 1 ? 3 : e[0] == 2 ? 1 : 2;
        for (int j = 1; j <= need; j++) cin >> e[j];
    }
    for (auto& [urgency, howMany] : urgentFiles(entries)) cout << urgency << ' ' << howMany << '\n';
    return 0;
}
