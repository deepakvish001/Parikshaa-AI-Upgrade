#include <bits/stdc++.h>
using namespace std;

// Return, for every position of s, the length of the shortest proof that covers it, or -1.
vector<int> proofLengths(const string& s, const string& t) {
    int n = s.size();
    string w = s + "{" + t;  // '{' comes right after 'z': the 27th letter
    int total = w.size();
    vector<int> link(1, -1), len(1, 0), ends(1, 0), prefix;
    vector<array<int, 27>> go(1);
    go[0].fill(0);
    int last = 0;
    for (char c : w) {
        int ch = c - 'a';
        int cur = len.size();
        len.push_back(len[last] + 1);
        link.push_back(0);
        ends.push_back(1);
        go.push_back({});
        go[cur].fill(0);
        int p = last;
        while (p >= 0 && !go[p][ch]) {
            go[p][ch] = cur;
            p = link[p];
        }
        if (p >= 0) {
            int q = go[p][ch];
            if (len[p] + 1 == len[q]) {
                link[cur] = q;
            } else {
                int clone = len.size();
                len.push_back(len[p] + 1);
                link.push_back(link[q]);
                ends.push_back(0);
                auto copy = go[q];
                go.push_back(copy);
                while (p >= 0 && go[p][ch] == q) {
                    go[p][ch] = clone;
                    p = link[p];
                }
                link[q] = link[cur] = clone;
            }
        }
        last = cur;
        prefix.push_back(cur);
    }
    int states = len.size();
    vector<vector<int>> order(total + 1);
    for (int v = 1; v < states; v++) order[len[v]].push_back(v);
    for (int l = total; l > 0; l--)
        for (int v : order[l]) ends[link[v]] += ends[v];

    vector<vector<pair<int, int>>> starting(n);
    for (int e = 0; e < n; e++) {
        int v = prefix[e];
        if (ends[v] == 1) {
            int need = len[link[v]] + 1;
            starting[e - need + 1].push_back({need, e});
        }
    }
    vector<int> later(n + 1, 3 * n);
    for (int i = n - 1; i >= 0; i--) {
        later[i] = later[i + 1];
        for (auto& [need, e] : starting[i]) later[i] = min(later[i], e);
    }
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    vector<int> answer(n);
    for (int p = 0; p < n; p++) {
        for (auto& item : starting[p]) heap.push(item);
        while (!heap.empty() && heap.top().second < p) heap.pop();
        int best = heap.empty() ? 3 * n : heap.top().first;
        best = min(best, later[p + 1] - p + 1);  // viz: stamp
        answer[p] = best <= n ? best : -1;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    cin >> s >> t;
    vector<int> answer = proofLengths(s, t);
    for (size_t i = 0; i < answer.size(); i++) cout << answer[i] << (i + 1 < answer.size() ? ' ' : '\n');
    return 0;
}
