#include <bits/stdc++.h>
using namespace std;

array<long long, 3> turn(array<long long, 3> v, char ch) {
    long long x = v[0], y = v[1], z = v[2];
    if (ch == 'X') return {x, -z, y};
    if (ch == 'x') return {x, z, -y};
    if (ch == 'Y') return {z, y, -x};
    if (ch == 'y') return {-z, y, x};
    if (ch == 'Z') return {-y, x, z};
    return {y, -x, z};
}

// queries[i] = {l, r, x, y, z}. Return one final point per query.
vector<array<long long, 3>> finalSpots(const string& plan, const vector<array<int, 5>>& queries) {
    vector<array<array<long long, 3>, 3>> prefix;
    prefix.push_back({{{1, 0, 0}, {0, 1, 0}, {0, 0, 1}}});
    for (char ch : plan) {
        auto last = prefix.back();
        prefix.push_back({turn(last[0], ch), turn(last[1], ch), turn(last[2], ch)});  // viz: grow
    }
    vector<array<long long, 3>> answer;
    for (auto& ask : queries) {
        const auto& before = prefix[ask[0] - 1];
        const auto& after = prefix[ask[1]];
        long long u[3];
        for (int j = 0; j < 3; j++)
            u[j] = before[j][0] * ask[2] + before[j][1] * ask[3] + before[j][2] * ask[4];
        array<long long, 3> spot;
        for (int i = 0; i < 3; i++) spot[i] = after[0][i] * u[0] + after[1][i] * u[1] + after[2][i] * u[2];
        answer.push_back(spot);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string plan;
    cin >> n >> q >> plan;
    vector<array<int, 5>> queries(q);
    for (auto& ask : queries)
        for (int& v : ask) cin >> v;
    for (auto& p : finalSpots(plan, queries)) cout << p[0] << ' ' << p[1] << ' ' << p[2] << '\n';
    return 0;
}
