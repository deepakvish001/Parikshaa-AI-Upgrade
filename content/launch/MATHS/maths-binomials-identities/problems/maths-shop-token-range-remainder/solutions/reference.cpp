#include <bits/stdc++.h>
using namespace std;

static int ch[1000][1000], up_[1000][1000];

// queries[t] = {n, A, B}. Return the sums modulo p.
vector<int> rangeChoices(int p, const vector<array<long long, 3>>& queries) {
    for (int a = 0; a < p; a++) {
        ch[a][0] = 1;
        for (int b = 1; b <= a; b++) ch[a][b] = (ch[a - 1][b - 1] + ch[a - 1][b]) % p;
        int running = 0;
        for (int b = 0; b < p; b++) {
            running = (running + ch[a][b]) % p;
            up_[a][b] = running;
        }
    }
    auto prefix = [&](long long n, long long k) -> int {
        if (k < 0) return 0;
        vector<pair<int, int>> digits;
        while (n) {
            digits.push_back({(int)(n % p), (int)(k % p)});
            n /= p;
            k /= p;
        }
        int total = 1, term = 1;
        for (int i = (int)digits.size() - 1; i >= 0; i--) {
            auto [a, b] = digits[i];
            total = (((total - term + p) % p) * up_[a][p - 1] + term * up_[a][b]) % p;  // viz: digit
            term = term * ch[a][b] % p;
        }
        return total;
    };
    vector<int> answers;
    for (const auto& [n, low, high] : queries) answers.push_back((prefix(n, high) - prefix(n, low - 1) + p) % p);
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p, q;
    cin >> p >> q;
    vector<array<long long, 3>> queries(q);
    for (auto& t : queries) cin >> t[0] >> t[1] >> t[2];
    for (int value : rangeChoices(p, queries)) cout << value << '\n';
    return 0;
}
