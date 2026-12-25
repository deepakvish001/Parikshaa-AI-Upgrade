#include <bits/stdc++.h>
using namespace std;

// each query is {a, b, k}. Return the fewest ladoos to add for each.
vector<long long> fewestLadoos(const vector<array<long long, 3>>& queries) {
    vector<long long> answers;
    const long long NONE = LLONG_MAX;
    for (const auto& query : queries) {
        long long a = query[0], b = query[1], k = query[2];
        long long best[4] = {0, NONE, NONE, NONE};
        for (int bit = 60; bit >= 0; bit--) {
            int lowA = (a >> bit) & 1, lowB = (b >> bit) & 1, one = (k >> bit) & 1;
            long long after[4] = {NONE, NONE, NONE, NONE};
            for (int state = 0; state < 4; state++) {
                if (best[state] == NONE) continue;
                for (int x = 0; x < 2; x++) {
                    int y = x ^ one;
                    if ((!(state & 1) && x < lowA) || (!(state & 2) && y < lowB)) continue;
                    int to = state | (x > lowA ? 1 : 0) | (y > lowB ? 2 : 0);
                    long long value = 2 * best[state] + (x & y);
                    after[to] = min(after[to], value);
                }
            }
            int pick = min_element(after, after + 4) - after;
            for (int s = 0; s < 4; s++) best[s] = s == pick ? after[s] : NONE;
        }
        long long shared = *min_element(best, best + 4);
        answers.push_back((k - a) + 2 * shared - b);  // viz: done
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<array<long long, 3>> queries(q);
    for (auto& query : queries)
        for (long long& v : query) cin >> v;
    for (long long answer : fewestLadoos(queries)) cout << answer << '\n';
    return 0;
}
