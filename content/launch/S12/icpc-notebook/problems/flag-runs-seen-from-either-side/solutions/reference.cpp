#include <bits/stdc++.h>
using namespace std;

static long long bothWays(const vector<string>& ropes) {
    vector<array<int, 26>> step(1);
    vector<int> link = {-1}, size = {0};
    step[0].fill(0);
    auto cloneOf = [&](int p, int c, int q) {
        int k = step.size();
        step.push_back(step[q]);
        link.push_back(link[q]);
        size.push_back(size[p] + 1);
        for (; p >= 0 && step[p][c] == q; p = link[p]) step[p][c] = k;
        link[q] = k;
        return k;
    };
    for (const string& rope : ropes) {
        string reversed(rope.rbegin(), rope.rend());
        for (const string* text : {&rope, (const string*)&reversed}) {
            int last = 0;
            for (char letter : *text) {
                int c = letter - 'a', q = step[last][c];
                if (q) {
                    last = size[q] == size[last] + 1 ? q : cloneOf(last, c, q);
                    continue;
                }
                int fresh = step.size();
                step.push_back({});
                step[fresh].fill(0);
                link.push_back(0);
                size.push_back(size[last] + 1);
                int p = last;
                for (; p >= 0 && !step[p][c]; p = link[p]) step[p][c] = fresh;
                if (p >= 0) {
                    q = step[p][c];
                    int to = size[q] == size[p] + 1 ? q : cloneOf(p, c, q);
                    link[fresh] = to;
                }
                last = fresh;
            }
        }
    }
    long long total = 0;
    for (size_t v = 1; v < step.size(); v++) total += size[v] - size[link[v]];
    return total;  // viz: all
}

static long long palindromes(const vector<string>& ropes) {
    vector<int> length = {-1, 0}, back = {0, 0};
    vector<array<int, 26>> child(2);
    child[0].fill(0);
    child[1].fill(0);
    for (const string& rope : ropes) {
        int last = 1;
        for (int i = 0; i < (int)rope.size(); i++) {
            int c = rope[i] - 'a';
            while (i - length[last] - 1 < 0 || rope[i - length[last] - 1] != rope[i]) last = back[last];
            if (!child[last][c]) {
                int node = length.size(), suffix = 1;
                if (length[last] >= 0) {
                    int p = back[last];
                    while (i - length[p] - 1 < 0 || rope[i - length[p] - 1] != rope[i]) p = back[p];
                    suffix = child[p][c];
                }
                length.push_back(length[last] + 2);
                back.push_back(suffix);
                child.push_back({});
                child[node].fill(0);
                child[last][c] = node;  // viz: pal
            }
            last = child[last][c];
        }
    }
    return length.size() - 2;
}

// Return the number of different sightings.
long long sightings(const vector<string>& ropes) {
    long long every = bothWays(ropes);
    long long mirror = palindromes(ropes);
    return (every + mirror) / 2;  // viz: half
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> ropes(n);
    for (auto& rope : ropes) cin >> rope;
    cout << sightings(ropes) << '\n';
    return 0;
}
