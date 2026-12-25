#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

struct Question {
    int n, a, b;
};

// parts[m] = number of partitions of m, from parts[m-1] + parts[m-2] - parts[m-5] - parts[m-7] + ...
vector<long long> partitions(int top) {
    vector<long long> parts(top + 1, 0);
    parts[0] = 1;
    for (int m = 1; m <= top; m++) {
        long long sum = 0;
        for (int k = 1; k * (3 * k - 1) / 2 <= m; k++) {
            int w = k * (3 * k - 1) / 2;
            long long two = parts[m - w] + (w + k <= m ? parts[m - w - k] : 0);
            sum += k % 2 == 1 ? two : -two;
        }
        parts[m] = (sum % MOD + MOD) % MOD;  // viz: part
    }
    return parts;
}

// Sum of parts[i] * parts[j] over a * i + b * j = rest.
long long pairs(const vector<long long>& parts, long long rest, long long a, long long b, long long step) {
    long long i = 0, sum = 0;
    while (a * i <= rest && (rest - a * i) % b != 0) i++;
    for (; a * i <= rest; i += step) sum = (sum + parts[i] * parts[(rest - a * i) / b]) % MOD;
    return sum;
}

// Return the answer to every question.
vector<long long> countCollections(const vector<Question>& questions) {
    int top = 0;
    for (auto& q : questions) top = max(top, q.n / min(q.a, q.b));
    vector<long long> parts = partitions(top), answers;
    for (auto& q : questions) {
        long long g = __gcd(q.a, q.b), both = (long long)q.a * q.b, total = 0;
        for (long long k = 0; q.n % g == 0 && k * (3 * k - 1) / 2 * both <= q.n; k++) {
            long long w = k * (3 * k - 1) / 2;
            long long two = pairs(parts, q.n - w * both, q.a, q.b, q.b / g);
            if (k > 0 && (w + k) * both <= q.n) two += pairs(parts, q.n - (w + k) * both, q.a, q.b, q.b / g);
            total += k % 2 == 0 ? two : -two;
        }
        answers.push_back((total % MOD + MOD) % MOD);
    }
    return answers;
}

int main() {
    int t;
    cin >> t;
    vector<Question> questions(t);
    for (auto& q : questions) cin >> q.n >> q.a >> q.b;
    for (long long x : countCollections(questions)) cout << x << '\n';
    return 0;
}
