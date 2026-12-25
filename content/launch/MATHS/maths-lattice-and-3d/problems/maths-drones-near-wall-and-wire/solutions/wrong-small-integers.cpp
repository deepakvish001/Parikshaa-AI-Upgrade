#include <bits/stdc++.h>
using namespace std;

// drones[i] = {x, y, z}; a query is {kind, d, r} (d is 0 for kind 2). Return one count per query.
vector<int> countNear(const vector<array<long long, 3>>& drones, const array<long long, 3>& normal,
                      const array<long long, 6>& wire, const vector<array<long long, 3>>& queries) {
    long long a = normal[0], b = normal[1], c = normal[2];
    long long ux = wire[3], uy = wire[4], uz = wire[5];
    vector<long long> walls, ropes;
    for (auto& p : drones) {
        walls.push_back(a * p[0] + b * p[1] + c * p[2]);
        long long i = p[0] - wire[0], j = p[1] - wire[1], k = p[2] - wire[2];
        long long s = j * uz - k * uy, t = k * ux - i * uz, w = i * uy - j * ux;
        ropes.push_back((int)(s * s + t * t + w * w));
    }
    sort(walls.begin(), walls.end());
    sort(ropes.begin(), ropes.end());
    long long sizeWall = a * a + b * b + c * c;
    long long sizeWire = ux * ux + uy * uy + uz * uz;
    vector<int> answer;
    for (auto& ask : queries) {
        long long kind = ask[0], d = ask[1], r = ask[2];
        int found;
        if (kind == 1) {
            long long limit = r * r * sizeWall;
            long long reach = (long long)sqrtl((long double)limit);
            while (reach * reach > limit) reach--;
            while ((reach + 1) * (reach + 1) <= limit) reach++;
            found = upper_bound(walls.begin(), walls.end(), d + reach) -
                    lower_bound(walls.begin(), walls.end(), d - reach);
        } else {
            found = upper_bound(ropes.begin(), ropes.end(), r * r * sizeWire) - ropes.begin();
        }
        answer.push_back(found);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    array<long long, 3> normal;
    for (auto& v : normal) cin >> v;
    array<long long, 6> wire;
    for (auto& v : wire) cin >> v;
    vector<array<long long, 3>> drones(n), queries(q);
    for (auto& p : drones) cin >> p[0] >> p[1] >> p[2];
    for (auto& ask : queries) {
        cin >> ask[0];
        ask[1] = 0;
        if (ask[0] == 1) cin >> ask[1];
        cin >> ask[2];
    }
    for (int v : countNear(drones, normal, wire, queries)) cout << v << '\n';
    return 0;
}
