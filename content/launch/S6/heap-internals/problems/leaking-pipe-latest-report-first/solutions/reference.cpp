#include <bits/stdc++.h>
using namespace std;

// Return the pipe fixed at every message with p = 0 (0 if nothing leaks).
vector<int> fixOrder(const vector<int>& p, const vector<int>& s) {
    vector<int> now(100001, 0), fixed;
    priority_queue<pair<int, int>> heap;  // (severity, -pipe)
    for (size_t i = 0; i < p.size(); i++) {
        if (p[i] > 0) {
            now[p[i]] = s[i];
            heap.push({s[i], -p[i]});  // viz: report
            continue;
        }
        while (!heap.empty() && now[-heap.top().second] != heap.top().first)
            heap.pop();  // viz: old
        int pipe = 0;
        if (!heap.empty()) {
            pipe = -heap.top().second;
            heap.pop();
        }
        now[pipe] = 0;
        fixed.push_back(pipe);  // viz: fix
    }
    return fixed;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> p(q), s(q);
    for (int i = 0; i < q; i++) cin >> p[i] >> s[i];
    for (int pipe : fixOrder(p, s)) cout << pipe << ' ';
    cout << '\n';
    return 0;
}
