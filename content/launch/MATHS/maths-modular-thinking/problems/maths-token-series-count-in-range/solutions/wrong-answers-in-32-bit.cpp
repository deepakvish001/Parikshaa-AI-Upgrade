#include <bits/stdc++.h>
using namespace std;

struct Ask {
    long long low, high;
    int t;
};

vector<long long> countShows(int m, int a, int b, const vector<Ask>& queries) {
    vector<vector<int>> positions(m);
    int x = a, y = b, period = 0;
    do {
        positions[x].push_back(period);
        period++;
        int z = (x + y) % m;  // viz: step
        x = y;
        y = z;
    } while (x != a || y != b);
    auto upTo = [&](long long n, int t) {
        const vector<int>& spots = positions[t];
        long long rest = n % period;
        return n / period * (long long)spots.size() + (lower_bound(spots.begin(), spots.end(), rest) - spots.begin());
    };
    vector<long long> answers;
    for (const Ask& ask : queries) answers.push_back((int)(upTo(ask.high, ask.t) - upTo(ask.low - 1, ask.t)));
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, a, b, q;
    cin >> m >> a >> b >> q;
    vector<Ask> queries(q);
    for (Ask& ask : queries) cin >> ask.low >> ask.high >> ask.t;
    for (long long v : countShows(m, a, b, queries)) cout << v << '\n';
    return 0;
}
