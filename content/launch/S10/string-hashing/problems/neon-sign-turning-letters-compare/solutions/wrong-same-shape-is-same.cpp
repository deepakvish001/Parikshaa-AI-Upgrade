#include <bits/stdc++.h>
using namespace std;

const long long MOD = 2147483647LL;

struct Sign {
    int n;
    vector<int> step;
    vector<long long> power, plain, hashed;
    void change(int i, int amount) {
        int fresh = ((step[i] + amount) % 26 + 26) % 26;
        long long delta = fresh - step[i];
        step[i] = fresh;
        long long weighted = delta * power[i];
        for (; i <= n; i += i & -i) { plain[i] += delta; hashed[i] += weighted; }
    }
    long long total(const vector<long long>& tree, int i) const {
        long long result = 0;
        for (; i > 0; i &= i - 1) result += tree[i];
        return result;
    }
};

// events holds {kind, x, y, z}. Return the answers of the kind 2 events.
vector<int> signAnswers(int n, const string& sign, const vector<array<int, 4>>& events) {
    mt19937 rng((unsigned)chrono::steady_clock::now().time_since_epoch().count());
    long long base = 1000003 + rng() % 100000000;
    Sign s;
    s.n = n;
    s.step.assign(n + 2, 0);
    s.power.assign(n + 1, 1);
    s.plain.assign(n + 1, 0);
    s.hashed.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) s.power[i] = s.power[i - 1] * base % MOD;
    int before = 0;
    for (int i = 1; i <= n; i++) {
        s.change(i, sign[i - 1] - 'a' - before);
        before = sign[i - 1] - 'a';
    }
    vector<int> answers;
    for (const auto& e : events) {
        int x = e[1], y = e[2], z = e[3];
        if (e[0] == 1) {
            s.change(x, z);  // viz: event
            if (y < n) s.change(y + 1, -z);
        } else {
            long long first = (s.total(s.hashed, x + z - 1) - s.total(s.hashed, x)) % MOD;
            long long second = (s.total(s.hashed, y + z - 1) - s.total(s.hashed, y)) % MOD;
            int result = 0;
            if ((first * s.power[y] - second * s.power[x]) % MOD == 0)
                result = (s.total(s.plain, x) - s.total(s.plain, y)) % 26 == 0 ? 2 : 2;
            answers.push_back(result);  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string sign;
    cin >> n >> q >> sign;
    vector<array<int, 4>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2] >> e[3];
    for (int a : signAnswers(n, sign, events)) cout << a << '\n';
    return 0;
}
