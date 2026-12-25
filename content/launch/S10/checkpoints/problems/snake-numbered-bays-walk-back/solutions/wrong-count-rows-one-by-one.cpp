#include <bits/stdc++.h>
using namespace std;

vector<long long> walkSteps(long long w, const vector<pair<long long, long long>>& queries) {
    vector<long long> answers;
    for (auto [x, y] : queries) {
        long long r1 = 0, c1 = x - 1, r2 = 0, c2 = y - 1;
        for (volatile long long left = c1; left >= w; left = left - w) r1++;
        for (volatile long long left = c2; left >= w; left = left - w) r2++;
        c1 -= r1 * w;
        c2 -= r2 * w;
        c1 = r1 % 2 ? w - c1 : c1 + 1;  // viz: first
        c2 = r2 % 2 ? w - c2 : c2 + 1;  // viz: second
        long long steps = r1 == r2 ? llabs(c1 - c2) : llabs(r1 - r2) + min(c1 + c2, 2 * (w + 1) - c1 - c2);
        answers.push_back(steps);  // viz: add
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long w;
    int q;
    cin >> w >> q;
    vector<pair<long long, long long>> queries(q);
    for (auto& [x, y] : queries) cin >> x >> y;
    for (long long v : walkSteps(w, queries)) cout << v << '\n';
    return 0;
}
