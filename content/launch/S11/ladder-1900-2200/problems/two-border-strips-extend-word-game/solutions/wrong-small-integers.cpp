#include <bits/stdc++.h>
using namespace std;

static void census(const string& word, long long words[28]) {
    vector<int> link{-1}, length{0};
    vector<array<int, 26>> go(1);
    go[0].fill(0);
    int last = 0;
    for (char ch : word) {
        int c = ch - 'a', cur = length.size();
        length.push_back(length[last] + 1);
        link.push_back(0);
        go.push_back({});
        int p = last;
        while (p >= 0 && !go[p][c]) {
            go[p][c] = cur;
            p = link[p];
        }
        if (p >= 0) {
            int q = go[p][c];
            if (length[p] + 1 == length[q]) link[cur] = q;
            else {
                int clone = length.size();
                length.push_back(length[p] + 1);
                link.push_back(link[q]);
                auto row = go[q];
                go.push_back(row);
                while (p >= 0 && go[p][c] == q) {
                    go[p][c] = clone;
                    p = link[p];
                }
                link[q] = link[cur] = clone;
            }
        }
        last = cur;
    }
    int states = length.size();
    vector<int> order(states), grundy(states, 0);
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int x, int y) { return length[x] > length[y]; });
    for (int state : order) {
        int seen = 0;
        for (int c = 0; c < 26; c++)
            if (go[state][c]) seen |= 1 << grundy[go[state][c]];
        int g = 0;
        while (seen >> g & 1) g++;
        grundy[state] = g;  // viz: state
        if (state) words[g] += length[state] - length[link[state]];
    }
}
long long winningPairs(const string& a, const string& b) {
    long long first[28] = {0}, second[28] = {0};
    census(a, first);
    census(b, second);
    long long na = 0, nb = 0, equal = 0;
    for (int g = 0; g < 28; g++) {
        na += first[g];
        nb += second[g];
        equal += first[g] * second[g];
    }
    return (int)(na * nb - equal);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string a, b;
    cin >> a >> b;
    cout << winningPairs(a, b) << '\n';
    return 0;
}
