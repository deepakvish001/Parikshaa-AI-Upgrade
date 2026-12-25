#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

long long expectedFlashes(int c, int r, const vector<string>& words) {
    int k = words.size();
    vector<vector<long long>> bets(k, vector<long long>(k, 0));  // bets[j][i]: ends of word i that are starts of word j
    vector<int> inside(k, 0);                                    // the words inside word i
    size_t longest = 0;
    for (auto& w : words) longest = std::max(longest, w.size());
    vector<long long> weight(longest + 1, 1);
    for (size_t i = 1; i <= longest; i++) weight[i] = weight[i - 1] * c % MOD;
    for (int j = 0; j < k; j++) {
        const string& w = words[j];
        int size = w.size(), at = 0;
        vector<int> back(size, 0);
        for (int i = 1; i < size; i++) {
            while (at && w[at] != w[i]) at = back[at - 1];
            if (w[at] == w[i]) at++;
            back[i] = at;
        }
        for (int i = 0; i < k; i++) {
            at = 0;
            for (char ch : words[i]) {
                if (at == size) at = back[at - 1];
                while (at && w[at] != ch) at = back[at - 1];
                if (w[at] == ch) at++;
                if (at == size && i != j) inside[i] |= 1 << j;
            }
            long long total = 0;
            const string& text = words[i];
            for (int len = 1; len <= size && len <= (int)text.size(); len++) {
                int same = 0;
                while (same < len && text[text.size() - len + same] == w[same]) same++;
                if (same == len) total += weight[len];
            }
            bets[j][i] = total % MOD;  // viz: pair
        }
    }
    // the expected time until the first word of the group is seen
    auto firstTime = [&](const vector<int>& group) {
        int n = group.size();
        vector<vector<long long>> rows(n, vector<long long>(n + 1, 1));
        for (int a = 0; a < n; a++)
            for (int b = 0; b < n; b++) rows[a][b] = bets[group[a]][group[b]];
        for (int col = 0; col < n; col++) {
            int at = col;
            while (rows[at][col] == 0) at++;
            swap(rows[col], rows[at]);
            long long inv = power(rows[col][col], MOD - 2);
            for (auto& x : rows[col]) x = x * inv % MOD;
            for (int i = 0; i < n; i++) {
                long long f = rows[i][col];
                if (i == col || f == 0) continue;
                for (int b = col; b <= n; b++) rows[i][b] = (rows[i][b] + (MOD - f) * rows[col][b]) % MOD;
            }
        }
        long long sum = 0;
        for (auto& row : rows) sum += row[n];
        return power(sum % MOD, MOD - 2);
    };
    long long choose[10][10] = {};
    for (int a = 0; a <= k; a++) {
        choose[a][0] = 1;
        for (int b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
    }
    long long answer = 0;
    int late = k - r + 1;  // the r-th smallest time is the late-th largest
    for (int mask = 1; mask < 1 << k; mask++) {
        int size = __builtin_popcount(mask);
        if (size < late) continue;
        vector<int> group;
        for (int i = 0; i < k; i++)
            if ((mask >> i & 1) && !(inside[i] & mask)) group.push_back(i);
        long long part = choose[size - 1][late - 1] * firstTime(group) % MOD;
        answer = (answer + ((size - late) % 2 ? MOD - part : part)) % MOD;  // viz: group
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c, k, r;
    cin >> c >> k >> r;
    vector<string> words(k);
    for (auto& w : words) cin >> w;
    cout << expectedFlashes(c, r, words) << '\n';
    return 0;
}
