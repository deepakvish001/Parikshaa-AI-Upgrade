#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

struct Question {
    int n, k, r;
};

// Return the answer to every question.
vector<long long> countCrystals(const vector<Question>& questions) {
    int top = 1;
    for (auto& q : questions) top = max(top, q.n);
    vector<long long> fact(top + 1, 1), back(top + 1, 1), answers;
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    for (long long b = fact[top], e = MOD - 2; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) back[top] = back[top] * b % MOD;
    for (int i = top; i > 0; i--) back[i - 1] = back[i] * i % MOD;
    for (auto& q : questions) {
        long long inner = q.n - q.k, total = 0;
        for (long long j = 0; j <= inner; j++) {
            long long u = inner - j;
            long long extra = q.n - 1 - q.r * j - u;  // what is left after 1 for each free number
            if (extra < 0 || (j == 2 && q.r > 1)) break;
            long long ways = extra == 0 ? 1 : 0;
            if (u > 0) ways = fact[extra + u - 1] * back[extra] % MOD * back[u - 1] % MOD;
            long long term = ways * back[j] % MOD * back[u] % MOD;
            total += j % 2 == 0 ? term : MOD - term;  // viz: exact
        }
        // rows: C(n, k) * inner! * total, and one of n turns is a crystal
        answers.push_back(fact[q.n - 1] * back[q.k] % MOD * (total % MOD) % MOD);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<Question> questions(t);
    for (auto& q : questions) cin >> q.n >> q.k >> q.r;
    for (long long x : countCrystals(questions)) cout << x << '\n';
    return 0;
}
