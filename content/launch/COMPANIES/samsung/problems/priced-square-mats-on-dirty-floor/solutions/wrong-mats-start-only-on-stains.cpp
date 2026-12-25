#include <bits/stdc++.h>
using namespace std;

long long cheapestMats(const vector<string>& floor, const vector<long long>& price) {
    int n = floor.size();
    const long long FAR = 1000000000000LL;
    unordered_map<long long, long long> memo;
    function<long long(int, long long)> go = [&](int pos, long long depth) -> long long {
        if (pos == n * n) return 0;
        long long key = depth * 64 + pos;
        auto it = memo.find(key);
        if (it != memo.end()) return it->second;
        int r = pos / n, c = pos % n;
        long long best = FAR;
        if ((depth >> (2 * c)) & 3) {
            best = go(pos + 1, depth - (1LL << (2 * c)));  // viz: skip
        } else {
            if (floor[r][c] != 'x') best = go(pos + 1, depth);  // viz: bare
            for (int k = 1; k <= 3 && floor[r][c] == 'x'; k++) {
                int e = c + k - 1;
                if (r + k > n || e >= n || ((depth >> (2 * e)) & 3)) break;
                bool pillar = false;
                for (int i = r; i < r + k; i++)
                    for (int j = c; j <= e; j++)
                        if (floor[i][j] == '#') pillar = true;
                if (pillar) break;
                if (!price[k - 1]) continue;
                long long add = (long long)(k - 1) << (2 * c);
                for (int j = c + 1; j <= e; j++) add += (long long)k << (2 * j);
                best = min(best, price[k - 1] + go(pos + 1, depth + add));  // viz: mat
            }
        }
        memo[key] = best;
        return best;
    };
    long long answer = go(0, 0);
    return answer >= FAR ? -1 : answer;
}

int main() {
    int n;
    vector<long long> price(3);
    cin >> n >> price[0] >> price[1] >> price[2];
    vector<string> floor(n);
    for (auto& row : floor) cin >> row;
    cout << cheapestMats(floor, price) << '\n';
    return 0;
}
