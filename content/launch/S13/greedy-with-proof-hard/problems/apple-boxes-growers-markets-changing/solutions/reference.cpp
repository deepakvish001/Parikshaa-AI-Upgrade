#include <bits/stdc++.h>
using namespace std;

// changes holds {t, x} as in the input, x from 1. Return the q + 1 answers.
vector<long long> mostBoxes(int w, vector<int> growers, vector<int> markets, const vector<pair<int, int>>& changes) {
    int n = growers.size();
    vector<int> upto(100002, 0);  // upto[v]: how many growers have at most v boxes
    for (int r : growers) upto[r]++;
    for (size_t v = 1; v < upto.size(); v++) upto[v] += upto[v - 1];
    int size = 1;
    while (size < n + 1) size *= 2;
    // The bound for i is base plus step[0..i].
    vector<long long> step(2 * size, 0), low(2 * size, 0), full(n + 2, 0);
    long long base = 0;
    for (int r : growers) base += r;
    for (int c : markets) {
        if (c / w >= n) {
            full[n]++;
        } else {
            full[c / w]++;
            step[size + c / w + 1] += c % w;
        }
    }
    vector<int> sorted_growers = growers;
    sort(sorted_growers.rbegin(), sorted_growers.rend());
    for (int i = n; i >= 1; i--) {
        full[i] += full[i + 1];
        step[size + i] += full[i] * w - sorted_growers[i - 1];
    }
    for (int x = size; x < 2 * size; x++) low[x] = step[x];
    auto pull = [&](int x) {
        step[x] = step[2 * x] + step[2 * x + 1];
        low[x] = min(low[2 * x], step[2 * x] + low[2 * x + 1]);
    };
    for (int x = size - 1; x > 0; x--) pull(x);
    vector<long long> answers = {base + low[1]};
    for (auto [t, x] : changes) {
        x--;
        int place, more;
        if (t == 1) {
            int v = growers[x]++;
            place = n - upto[v] + 1;  // the last of the equal ones, counted from the largest
            upto[v]--;
            base++;
            more = -1;
        } else if (t == 2) {
            int v = growers[x]--;
            place = n - upto[v - 1];
            upto[v - 1]++;
            base--;
            more = 1;
        } else if (t == 3) {
            place = markets[x]++ / w + 1;
            more = 1;
        } else {
            place = (markets[x]-- + w - 1) / w;
            more = -1;
        }
        if (place <= n) {
            int y = size + place;
            step[y] += more;
            low[y] += more;
            for (y /= 2; y > 0; y /= 2) pull(y);
        }
        answers.push_back(base + low[1]);  // viz: change
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q, w;
    cin >> n >> m >> q >> w;
    vector<int> growers(n), markets(m);
    vector<pair<int, int>> changes(q);
    for (int& r : growers) cin >> r;
    for (int& c : markets) cin >> c;
    for (auto& [t, x] : changes) cin >> t >> x;
    for (long long x : mostBoxes(w, growers, markets, changes)) cout << x << '\n';
    return 0;
}
