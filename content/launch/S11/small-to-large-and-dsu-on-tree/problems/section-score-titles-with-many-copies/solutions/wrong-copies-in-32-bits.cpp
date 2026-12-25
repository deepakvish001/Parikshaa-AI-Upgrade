#include <bits/stdc++.h>
using namespace std;

struct Stock {
    unordered_map<int, long long> total;  // title -> copies
    unordered_map<long long, int> exact;  // copies above the score -> titles
    int score = 0, above = 0;

    void add(int t, long long c) {
        long long& held = total[t];
        long long old = held;
        held = (int)((unsigned)held + (unsigned)c);
        if (old > score) exact[old]--;
        if (held > score) {
            exact[held]++;
            if (old <= score) above++;  // viz: more
        }
        while (above > score) {
            score++;
            auto it = exact.find(score);
            if (it != exact.end()) {
                above -= it->second;  // viz: raise
                exact.erase(it);
            }
        }
    }
};

// parent, title and copies are for sections 1..n (index 0 unused). Return the scores of 1..n.
vector<int> sectionScores(int n, const vector<int>& parent, const vector<int>& title, const vector<int>& copies) {
    vector<Stock> bag(n + 1);
    vector<int> answer(n);
    for (int v = n; v >= 1; v--) {
        bag[v].add(title[v], copies[v]);
        answer[v - 1] = bag[v].score;
        if (v == 1) break;
        int p = parent[v];
        if (bag[v].total.size() > bag[p].total.size()) swap(bag[v], bag[p]);
        for (auto& [t, c] : bag[v].total) bag[p].add(t, c);
        bag[v] = Stock();
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), title(n + 1, 0), copies(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> title[i];
    for (int i = 1; i <= n; i++) cin >> copies[i];
    for (int s : sectionScores(n, parent, title, copies)) cout << s << ' ';
    cout << '\n';
    return 0;
}
