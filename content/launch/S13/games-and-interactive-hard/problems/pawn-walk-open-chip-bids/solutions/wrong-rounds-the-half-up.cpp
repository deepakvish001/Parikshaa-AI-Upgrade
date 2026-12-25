#include <bits/stdc++.h>
using namespace std;

// Arrow i goes from a[i] to b[i]. Return the n answers.
vector<int> fewestChips(int n, int m, int t, const vector<int>& a, const vector<int>& b) {
    vector<vector<int>> outOf(n + 1), into(n + 1);
    for (int i = 0; i < m; i++) {
        outOf[a[i]].push_back(b[i]);
        into[b[i]].push_back(a[i]);
    }
    int hopeless = t + 1;
    vector<int> need(n + 1, hopeless), told(n + 1, hopeless), low(n + 1, hopeless), high(n + 1, hopeless), atHigh(n + 1);
    for (int v = 1; v <= n; v++) atHigh[v] = outOf[v].size();
    vector<char> waiting(n + 1, 0);
    need[n] = 0;
    deque<int> line = {n};
    while (!line.empty()) {
        int to = line.front();
        line.pop_front();
        waiting[to] = 0;
        int old = told[to];
        told[to] = need[to];  // viz: take
        for (int square : into[to]) {
            if (square == n) continue;
            low[square] = min(low[square], told[to]);
            if (old == high[square] && --atHigh[square] == 0) {
                high[square] = 0;
                for (int v : outOf[square]) {
                    if (told[v] > high[square]) {
                        high[square] = told[v];
                        atHigh[square] = 0;
                    }
                    if (told[v] == high[square]) atHigh[square]++;
                }
            }
            int chips = (low[square] + high[square] + 1) / 2;
            if (chips < need[square]) {
                need[square] = chips;
                if (!waiting[square]) {
                    waiting[square] = 1;
                    line.push_back(square);
                }
            }
        }
    }
    vector<int> answer(need.begin() + 1, need.end());
    for (int& x : answer)
        if (x > t) x = -1;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, t;
    cin >> n >> m >> t;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    vector<int> answer = fewestChips(n, m, t, a, b);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
