#include <bits/stdc++.h>
using namespace std;

vector<long long> countStrides(long long n, const vector<pair<long long, long long>>& questions) {
    vector<long long> primes;
    long long rest = n;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d) continue;
        primes.push_back(d);
        while (rest % d == 0) rest /= d;
    }
    if (rest > 1) primes.push_back(rest);
    vector<long long> answers;
    for (auto [x, last] : questions) {
        vector<pair<long long, int>> terms = {{1, 1}};
        for (long long p : primes) {
            long long power = p;
            while (n % power == 0 && x % power == 0) power *= p;
            if (n % power != 0) continue;
            int have = terms.size();
            for (int i = 0; i < have; i++) terms.push_back({terms[i].first * power, -terms[i].second});
        }
        long long total = 0;
        for (auto [value, sign] : terms) {
            total += sign * (last / value);  // viz: term
        }
        answers.push_back(total);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int q;
    cin >> n >> q;
    vector<pair<long long, long long>> questions(q);
    for (auto& e : questions) cin >> e.first >> e.second;
    for (long long answer : countStrides(n, questions)) cout << answer << '\n';
    return 0;
}
