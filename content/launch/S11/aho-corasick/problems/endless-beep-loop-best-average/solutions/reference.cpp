#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> bestAverage(int k, const vector<string>& words, const vector<int>& score) {
    vector<array<int, 6>> go(1);
    go[0].fill(0);
    vector<long long> gain(1, 0);
    for (size_t i = 0; i < words.size(); i++) {
        int u = 0;
        for (char ch : words[i]) {
            int c = ch - 'a';
            if (!go[u][c]) {
                go[u][c] = go.size();
                go.push_back({});
                gain.push_back(0);
            }
            u = go[u][c];
        }
        gain[u] += score[i];
    }
    int size = go.size();
    vector<int> fail(size, 0), order(1, 0);
    for (size_t at = 0; at < order.size(); at++) {
        int u = order[at];
        if (u) gain[u] += gain[fail[u]];
        for (int c = 0; c < k; c++) {
            int v = go[u][c];
            if (v) {
                fail[v] = u ? go[fail[u]][c] : 0;
                order.push_back(v);
            } else if (u) {
                go[u][c] = go[fail[u]][c];
            }
        }
    }
    const long long LOW = LLONG_MIN;
    vector<vector<long long>> rows(size + 1, vector<long long>(size, LOW));
    rows[0].assign(size, 0);
    for (int length = 1; length <= size; length++) {
        for (int u = 0; u < size; u++) {
            if (rows[length - 1][u] == LOW) continue;
            for (int c = 0; c < k; c++) {
                int v = go[u][c];
                rows[length][v] = max(rows[length][v], rows[length - 1][u] + gain[v]);  // viz: length
            }
        }
    }
    long long p = 0, q = 0;
    for (int v = 0; v < size; v++) {
        long long last = rows[size][v];
        if (last == LOW) continue;
        long long a = 0, b = 0;
        for (int i = 0; i < size; i++) {
            if (rows[i][v] == LOW) continue;
            long long top = last - rows[i][v], bottom = size - i;
            if (!b || top * b < a * bottom) a = top, b = bottom;
        }
        if (!q || a * q > p * b) p = a, q = b;
    }
    long long g = __gcd(llabs(p), q);
    return {p / g, q / g};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, m;
    cin >> k >> m;
    vector<string> words(m);
    vector<int> score(m);
    for (int i = 0; i < m; i++) cin >> words[i] >> score[i];
    auto [p, q] = bestAverage(k, words, score);
    cout << p << ' ' << q << '\n';
    return 0;
}
