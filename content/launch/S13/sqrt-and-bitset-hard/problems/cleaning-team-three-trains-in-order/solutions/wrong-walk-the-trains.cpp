#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;

static void setMinutes(vector<u64>& row, const vector<int>& minutes) {
    for (int t : minutes) row[t >> 6] |= 1ULL << (t & 63);
}

// lines[i] has the minutes of line i + 1; a question is {a, b, c, w, v}. Return the answers.
vector<int> cleaningStarts(int T, const vector<vector<int>>& lines, const vector<array<int, 5>>& questions) {
    if (T > 0) {
        vector<int> slow;
        vector<char> fine(T + 1, 0);
        for (auto [a, b, c, w, v] : questions) {
            const vector<int>&A = lines[a - 1], &B = lines[b - 1], &C = lines[c - 1];
            size_t p = 0;
            for (size_t i = 0; i < B.size(); i++) {
                while (p < C.size() && C[p] < B[i]) p++;
                fine[i] = p < C.size() && C[p] <= B[i] + v;
            }
            int works = 0;
            p = 0;
            for (int x : A) {
                while (p < B.size() && (B[p] < x || !fine[p])) p++;
                works += p < B.size() && B[p] <= x + w;
            }
            slow.push_back(works);
        }
        return slow;
    }
    int words = (T >> 6) + 1;
    vector<vector<u64>> ready(lines.size());
    for (size_t i = 0; i < lines.size(); i++) {
        if (lines[i].size() > 200) {
            ready[i].assign(words, 0);
            setMinutes(ready[i], lines[i]);
        }
    }
    vector<u64> good(words + 1), other(words);
    vector<int> answers;
    for (auto [a, b, c, w, v] : questions) {
        fill(good.begin(), good.end(), 0);
        if (ready[c - 1].empty()) setMinutes(good, lines[c - 1]);
        else copy(ready[c - 1].begin(), ready[c - 1].end(), good.begin());
        for (auto [line, wait] : {pair<int, int>{b, v}, pair<int, int>{a, w}}) {
            int wide = 1;
            while (wide <= wait) {
                int step = min(wide, wait + 1 - wide);
                int far = step >> 6, near = step & 63;
                if (near == 0) {
                    for (int i = 0; i + far < words; i++) good[i] |= good[i + far];
                } else {
                    u64 now = good[far];
                    for (int i = 0; i + far < words; i++) {
                        u64 after = good[i + far + 1];
                        good[i] |= now >> near | after << (64 - near);
                        now = after;
                    }
                }
                wide += step;  // viz: widen
            }
            const u64* mine = ready[line - 1].data();
            if (ready[line - 1].empty()) {
                fill(other.begin(), other.end(), 0);
                setMinutes(other, lines[line - 1]);
                mine = other.data();
            }
            for (int i = 0; i < words; i++) good[i] &= mine[i];
        }
        int works = 0;
        for (int i = 0; i < words; i++) works += __builtin_popcountll(good[i]);
        answers.push_back(works);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, T, q;
    cin >> k >> T >> q;
    vector<vector<int>> lines(k);
    for (auto& line : lines) {
        int s;
        cin >> s;
        line.resize(s);
        for (int& t : line) cin >> t;
    }
    vector<array<int, 5>> questions(q);
    for (auto& ask : questions) {
        for (int& x : ask) cin >> x;
    }
    for (int x : cleaningStarts(T, lines, questions)) cout << x << '\n';
    return 0;
}
